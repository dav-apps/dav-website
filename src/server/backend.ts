import axios from "axios"
axios.defaults.timeout = 12000
import express from "express"
import { randomBytes } from "node:crypto"
import { DateTime } from "luxon"
import Stripe from "stripe"
import {
	Dav,
	Auth,
	User,
	Environment,
	isSuccessStatusCode,
	AppsController,
	SessionsController,
	UsersController,
	DevsController,
	UserSnapshotsController,
	AppUserSnapshotsController,
	CheckoutSessionsController,
	CustomerPortalSessionsController,
	List,
	ApiResponse,
	ApiErrorResponse,
	ErrorCode,
	UserResource,
	DevResource,
	AppResource,
	UserSnapshotResource,
	AppUserSnapshotResource,
	CheckoutSessionResource,
	CustomerPortalSessionResource,
	Plan,
	convertUserResourceToUser,
	convertDevResourceToDev,
	convertAppResourceToApp
} from "dav-js"
import { CsrfToken, CsrfTokenContext } from "./types"
import { supportedLocales, getLocale } from "../locales"

const accessTokenCookieName = "accessToken"

export class WebsiteBackend {
	public readonly express: express.Express
	private initialized: boolean = false
	private auth: Auth
	private csrfTokenStore: {
		[key: string]: CsrfToken
	} = {}
	// Requests per client for /api/check_email, to slow down email enumeration
	private emailCheckRequests = new Map<string, number[]>()

	constructor() {
		this.express = express()
		this.mountRoutes()
	}

	private mountRoutes() {
		const router = express.Router()
		this.express.disable("x-powered-by")
		this.express.use((req, res, next) => {
			if (req.path !== "/api/page") return next()
			const target =
				typeof req.query.path === "string" ? req.query.path : "/"
			if (
				!/^\/(?!\/)/.test(target) ||
				target.startsWith("/api/") ||
				target.includes("\\")
			)
				return res.sendStatus(400)
			res.locals.pageRequest = true
			res.setHeader("Cache-Control", "private, no-store")
			res.vary("Accept-Language")
			req.url = target
			res.redirect = (statusOrUrl: string | number, url?: string): void => {
				res.json({
					redirect: this.localRedirect(
						typeof statusOrUrl === "string" ? statusOrUrl : url || "/"
					)
				})
			}
			next()
		})

		router.use(express.json())
		router.use(express.raw({ type: "image/*", limit: "2mb" }))

		router.use((req, res, next) => {
			this.init()
			if (
				req.path.startsWith("/api/") &&
				req.method !== "GET" &&
				!this.auth
			) {
				res.status(503).json({ errors: ["SERVER_NOT_CONFIGURED"] })
				return
			}
			const anonymous = [
				"/api/login",
				"/api/login_with_identity_provider",
				"/api/login_with_code",
				"/api/send_login_code",
				"/api/signup",
				"/api/check_email",
				"/api/send_password_reset_email",
				"/api/set_password"
			]
			if (
				req.path.startsWith("/api/") &&
				!anonymous.includes(req.path) &&
				!this.getRequestCookies(req)["accessToken"]
			) {
				res.status(401).json({ errors: ["SESSION_EXPIRED"] })
				return
			}
			next()
		})

		//#region Public endpoints
		router.get("/", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)
			let message = req.query.message

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			let errorMessageText = null
			let successMessageText = null

			if (message == "passwordReset") {
				successMessageText = locale.misc.messages.passwordResetMessage
			} else if (message == "confirmUser") {
				successMessageText = locale.misc.messages.confirmUserMessage
			} else if (message == "changeEmail") {
				successMessageText = locale.misc.messages.saveNewEmailMessage
			} else if (message == "changePassword") {
				successMessageText = locale.misc.messages.saveNewPasswordMessage
			} else if (message == "resetEmail") {
				successMessageText = locale.misc.messages.resetNewEmailMessage
			} else if (message == "error") {
				errorMessageText = locale.misc.messages.errorMessage
			}

			if (userResponse.user != null) {
				this.renderPage(req, res, next, "user-start-page/user-start-page", {
					lang: locale.lang,
					locale: locale.userStartPage,
					navbarLocale: locale.navbarComponent,
					user: convertUserResourceToUser(userResponse.user),
					errorMessageText,
					successMessageText
				})
			} else {
				this.renderPage(req, res, next, "start-page/start-page", {
					lang: locale.lang,
					locale: locale.startPage,
					navbarLocale: locale.navbarComponent,
					footerLocale: locale.footerComponent,
					user: null,
					isMobile: req.headers["sec-ch-ua-mobile"] == "?1",
					errorMessageText,
					successMessageText
				})
			}
		})

		router.get("/login", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)
			let csrfToken = this.addCsrfToken(CsrfTokenContext.LoginPage)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			let appId = Number(req.query.appId)
			let apiKey = req.query.apiKey as string
			let redirectUrl = req.query.redirectUrl as string
			let redirect = req.query.redirect as string

			if (redirectUrl) redirectUrl = decodeURIComponent(redirectUrl).trim()
			if (redirect) redirect = decodeURIComponent(redirect).trim()

			let websiteLogin =
				isNaN(appId) && apiKey == null && redirectUrl == null

			if (websiteLogin && userResponse.user != null) {
				if (redirect != null) {
					res.redirect(this.localRedirect(redirect))
				} else {
					res.redirect("/")
				}

				return
			} else if (!websiteLogin) {
				// Check if appId, apiKey and redirectUrl are present and valid
				if (
					isNaN(appId) ||
					appId <= 0 ||
					apiKey == null ||
					apiKey.length < 2 ||
					redirectUrl == null ||
					redirectUrl.length < 2
				) {
					res.redirect("/?message=error")
					return
				}
			}

			this.renderPage(req, res, next, "login-page/login-page", {
				lang: locale.lang,
				locale: locale.loginPage,
				navbarLocale: locale.navbarComponent,
				sessionExpiredDialogLocale: locale.misc.expiredSessionDialog,
				user: userResponse.user,
				csrfToken,
				websiteLogin,
				googleClientId: process.env.GOOGLE_CLIENT_ID || null
			})
		})

		// Login and signup share one page: /login asks for the email first
		router.get("/signup", (req, res) => {
			const query = req.url.includes("?")
				? req.url.slice(req.url.indexOf("?"))
				: ""
			res.redirect(301, "/login" + query)
		})

		router.get("/logout", (req, res) => {
			// Remove the accessToken cookie and redirect to the start page
			res.clearCookie("accessToken").redirect("/")
		})

		router.get("/forgot-password", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)
			let csrfToken = this.addCsrfToken(CsrfTokenContext.ForgotPasswordPage)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(
				req,
				res,
				next,
				"forgot-password-page/forgot-password-page",
				{
					lang: locale.lang,
					locale: locale.forgotPasswordPage,
					navbarLocale: locale.navbarComponent,
					sessionExpiredDialogLocale: locale.misc.expiredSessionDialog,
					user: userResponse.user,
					csrfToken
				}
			)
		})

		router.get("/reset-password", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)
			let csrfToken = this.addCsrfToken(CsrfTokenContext.PasswordResetPage)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			let userId = Number(req.query.userId)
			let passwordConfirmationToken = req.query
				.passwordConfirmationToken as string

			if (
				isNaN(userId) ||
				userId <= 0 ||
				passwordConfirmationToken == null ||
				passwordConfirmationToken.length < 3
			) {
				res.redirect("/?message=error")
				return
			}

			this.renderPage(
				req,
				res,
				next,
				"password-reset-page/password-reset-page",
				{
					lang: locale.lang,
					locale: locale.passwordResetPage,
					navbarLocale: locale.navbarComponent,
					sessionExpiredDialogLocale: locale.misc.expiredSessionDialog,
					user: userResponse.user,
					csrfToken
				}
			)
		})

		router.get("/email-link", async (req, res, next) => {
			let type = req.query.type

			if (type == null) {
				res.redirect("/?message=error")
				return
			}

			let userId = Number(req.query.userId)
			let passwordConfirmationToken = req.query
				.passwordConfirmationToken as string
			let emailConfirmationToken = req.query.emailConfirmationToken as string

			switch (type) {
				case "confirmUser":
					// Check if user id and email confirmation token are present
					if (
						!isNaN(userId) &&
						userId > 0 &&
						emailConfirmationToken != null &&
						emailConfirmationToken.length >= 2
					) {
						let response = await UsersController.confirmUser(`id`, {
							auth: this.auth,
							id: userId,
							emailConfirmationToken
						})

						if (!Array.isArray(response)) {
							res.redirect("/?message=confirmUser")
							return
						}
					}
					break
				case "changeEmail":
					// Check if user id and email confirmation token are present
					if (
						!isNaN(userId) &&
						userId > 0 &&
						emailConfirmationToken != null &&
						emailConfirmationToken.length >= 2
					) {
						let response = await UsersController.saveNewEmailOfUser(
							`id`,
							{
								auth: this.auth,
								id: userId,
								emailConfirmationToken
							}
						)

						if (!Array.isArray(response)) {
							res.redirect("/?message=changeEmail")
							return
						}
					}
					break
				case "changePassword":
					// Check if user id and password confirmation token are present
					if (
						!isNaN(userId) &&
						userId > 0 &&
						passwordConfirmationToken != null &&
						passwordConfirmationToken.length >= 2
					) {
						let response = await UsersController.saveNewPasswordOfUser(
							`id`,
							{
								auth: this.auth,
								id: userId,
								passwordConfirmationToken
							}
						)

						if (!Array.isArray(response)) {
							res.redirect("/?message=changePassword")
							return
						}
					}
					break
				case "resetEmail":
					// Check if user id and email confirmation token are present
					if (
						!isNaN(userId) &&
						userId > 0 &&
						emailConfirmationToken != null &&
						emailConfirmationToken.length >= 2
					) {
						let response = await UsersController.resetEmailOfUser(`id`, {
							auth: this.auth,
							id: userId,
							emailConfirmationToken
						})

						if (!Array.isArray(response)) {
							res.redirect("/?message=resetEmail")
							return
						}
					}
					break
			}

			res.redirect("/?message=error")
		})

		router.get("/contact", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(req, res, next, "contact-page/contact-page", {
				lang: locale.lang,
				locale: locale.contactPage,
				navbarLocale: locale.navbarComponent,
				footerLocale: locale.footerComponent,
				user: userResponse.user
			})
		})

		router.get("/privacy", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(req, res, next, "privacy-page/privacy-page", {
				lang: locale.lang,
				locale: locale.privacyPage,
				navbarLocale: locale.navbarComponent,
				footerLocale: locale.footerComponent,
				user: userResponse.user
			})
		})

		router.get("/calendo", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(req, res, next, "calendo-page/calendo-page", {
				lang: locale.lang,
				locale: locale.calendoPage,
				navbarLocale: locale.navbarComponent,
				footerLocale: locale.footerComponent,
				user: userResponse.user
			})
		})

		router.get("/storyline", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(req, res, next, "storyline-page/storyline-page", {
				lang: locale.lang,
				locale: locale.storylinePage,
				navbarLocale: locale.navbarComponent,
				footerLocale: locale.footerComponent,
				user: userResponse.user
			})
		})

		router.get("/universalsoundboard", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(
				req,
				res,
				next,
				"universalsoundboard-page/universalsoundboard-page",
				{
					lang: locale.lang,
					locale: locale.universalsoundboardPage,
					navbarLocale: locale.navbarComponent,
					footerLocale: locale.footerComponent,
					user: userResponse.user
				}
			)
		})

		router.get("/pocketlib", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(req, res, next, "pocketlib-page/pocketlib-page", {
				lang: locale.lang,
				locale: locale.pocketlibPage,
				navbarLocale: locale.navbarComponent,
				footerLocale: locale.footerComponent,
				user: userResponse.user
			})
		})

		router.get("/pocketlib/terms", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(
				req,
				res,
				next,
				"pocketlib-terms-page/pocketlib-terms-page",
				{
					lang: locale.lang,
					locale: locale.pocketlibTermsPage,
					navbarLocale: locale.navbarComponent,
					footerLocale: locale.footerComponent,
					user: userResponse.user
				}
			)
		})

		router.get("/pricing", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			this.renderPage(req, res, next, "pricing-page/pricing-page", {
				lang: locale.lang,
				locale: locale.pricingPage,
				navbarLocale: locale.navbarComponent,
				footerLocale: locale.footerComponent,
				pricingLocale: locale.misc.pricing,
				user: userResponse.user,
				isMobile: req.headers["sec-ch-ua-mobile"] == "?1"
			})
		})

		router.get("/user", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)
			let csrfToken = this.addCsrfToken(CsrfTokenContext.UserPage)

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			let card = null
			let periodEndDate = null
			let showUpgradeSuccessMessage = false

			if (userResponse.user == null) {
				res.redirect("/login?redirect=user")
				return
			}

			let user = convertUserResourceToUser(userResponse.user)

			if (user.PeriodEnd != null) {
				periodEndDate = DateTime.fromJSDate(user.PeriodEnd)
					.setLocale(locale.lang)
					.toFormat("DDD")
			}

			showUpgradeSuccessMessage =
				req.query.plan != null && req.query.plan === user.Plan

			if (user.StripeCustomerId && process.env.STRIPE_SECRET_KEY) {
				// Get the stripe customer and payment method
				let stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
					maxNetworkRetries: 2
				})

				try {
					let paymentMethods = await stripe.customers.listPaymentMethods(
						user.StripeCustomerId,
						{ limit: 1, type: "card" }
					)

					if (paymentMethods.data.length > 0) {
						card = paymentMethods.data[0].card
					}
				} catch (error) {
					if (
						error instanceof Stripe.errors.StripeInvalidRequestError &&
						error.code == "resource_missing" &&
						error.param == "id"
					) {
						// The customer does not exist for the configured Stripe mode.
						// Fall back to the free plan instead of failing the user page.
						user.Plan = Plan.Free
						user.SubscriptionStatus = null
						user.PeriodEnd = null
						periodEndDate = null
						showUpgradeSuccessMessage = false
					} else {
						throw error
					}
				}
			}

			this.renderPage(req, res, next, "user-page/user-page", {
				lang: locale.lang,
				locale: locale.userPage,
				navbarLocale: locale.navbarComponent,
				pricingLocale: locale.misc.pricing,
				sessionExpiredDialogLocale: locale.misc.expiredSessionDialog,
				user,
				csrfToken,
				isMobile: req.headers["sec-ch-ua-mobile"] == "?1",
				card,
				periodEndDate,
				showUpgradeSuccessMessage
			})
		})

		router.get("/dev", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let accessToken = this.getRequestCookies(req)["accessToken"]
			let userResponse = await this.getUser(accessToken)
			let devResponse = await this.getDev(userResponse.accessToken)

			if (devResponse.accessToken) {
				this.setAccessTokenCookie(res, devResponse.accessToken)
			}

			if (userResponse.user == null) {
				res.redirect("/login?redirect=dev")
				return
			} else if (devResponse.dev == null) {
				res.redirect("/")
				return
			}

			this.renderPage(req, res, next, "dev-page/dev-page", {
				lang: locale.lang,
				locale: locale.devPage,
				navbarLocale: locale.navbarComponent,
				user: convertUserResourceToUser(userResponse.user),
				dev: convertDevResourceToDev(devResponse.dev)
			})
		})

		router.get("/dev/statistics", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let accessToken = this.getRequestCookies(req)["accessToken"]
			let userResponse = await this.getUser(accessToken)
			let devResponse = await this.getDev(userResponse.accessToken)
			let csrfToken = this.addCsrfToken(CsrfTokenContext.DevPages)

			if (devResponse.accessToken) {
				this.setAccessTokenCookie(res, devResponse.accessToken)
			}

			if (userResponse.user == null) {
				res.redirect(
					`/login?redirect=${encodeURIComponent("dev/statistics")}`
				)
				return
			} else if (devResponse.dev == null) {
				res.redirect("/")
				return
			}

			this.renderPage(req, res, next, "statistics-page/statistics-page", {
				lang: locale.lang,
				locale: locale.statisticsPage,
				navbarLocale: locale.navbarComponent,
				csrfToken,
				user: convertUserResourceToUser(userResponse.user)
			})
		})

		router.get("/dev/:appId", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let accessToken = this.getRequestCookies(req)["accessToken"]
			let userResponse = await this.getUser(accessToken)
			let devResponse = await this.getDev(userResponse.accessToken)
			let csrfToken = this.addCsrfToken(CsrfTokenContext.DevPages)

			if (devResponse.accessToken) {
				this.setAccessTokenCookie(res, devResponse.accessToken)
			}

			if (userResponse.user == null) {
				res.redirect(
					`/login?redirect=${encodeURIComponent(
						`dev/${req.params.appId}`
					)}`
				)
				return
			} else if (devResponse.dev == null) {
				res.redirect("/")
				return
			}

			this.renderPage(req, res, next, "app-page/app-page", {
				lang: locale.lang,
				locale: locale.appPage,
				navbarLocale: locale.navbarComponent,
				csrfToken,
				user: convertUserResourceToUser(userResponse.user)
			})
		})

		router.get("/dev/:appId/statistics", async (req, res, next) => {
			let locale = getLocale(req.acceptsLanguages(supportedLocales))
			let accessToken = this.getRequestCookies(req)["accessToken"]
			let userResponse = await this.getUser(accessToken)
			let devResponse = await this.getDev(userResponse.accessToken)
			let csrfToken = this.addCsrfToken(CsrfTokenContext.DevPages)

			if (devResponse.accessToken) {
				this.setAccessTokenCookie(res, devResponse.accessToken)
			}

			if (userResponse.user == null) {
				res.redirect(
					`/login?redirect=${encodeURIComponent(
						`dev/${req.params.appId}/statistics`
					)}`
				)
				return
			} else if (devResponse.dev == null) {
				res.redirect("/")
				return
			}

			this.renderPage(
				req,
				res,
				next,
				"app-statistics-page/app-statistics-page",
				{
					lang: locale.lang,
					locale: locale.statisticsPage,
					navbarLocale: locale.navbarComponent,
					csrfToken,
					user: convertUserResourceToUser(userResponse.user)
				}
			)
		})
		//#endregion

		//#region API endpoints
		router.get("/api/user_snapshots", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.DevPages
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let result = await this.getUserSnapshots(
				accessToken,
				req.query.months ? Number(req.query.months) : 1
			)

			if (result.accessToken) {
				this.setAccessTokenCookie(res, result.accessToken)
			}

			if (Array.isArray(result.response)) {
				res.status(500).send({ errors: result.response })
			} else {
				res.send(result.response.items)
			}
		})

		router.get("/api/app/:id", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.DevPages
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let result = await this.getApp(accessToken, req)

			if (result.accessToken) {
				this.setAccessTokenCookie(res, result.accessToken)
			}

			if (Array.isArray(result.response)) {
				res.status(500).send({ errors: result.response })
			} else {
				res.send(convertAppResourceToApp(result.response))
			}
		})

		router.get("/api/app/:id/user_snapshots", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.DevPages
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let result = await this.getAppUserSnapshots(
				accessToken,
				Number(req.params.id),
				req.query.months ? Number(req.query.months) : 1
			)

			if (result.accessToken) {
				this.setAccessTokenCookie(res, result.accessToken)
			}

			if (Array.isArray(result.response)) {
				res.status(500).send({ errors: result.response })
			} else {
				res.send(result.response.items)
			}
		})

		router.post("/api/login", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.LoginPage
				)
			) {
				res.status(403).end()
				return
			}

			// Do the API request
			let response = await SessionsController.createSession(
				`
					accessToken
					websiteAccessToken
				`,
				{
					auth: this.auth,
					email: req.body.email,
					password: req.body.password,
					appId: Number(req.body.appId),
					apiKey: req.body.apiKey || process.env.DAV_API_KEY,
					deviceName: req.body.deviceName,
					deviceOs: req.body.deviceOs
				}
			)

			if (Array.isArray(response)) {
				res.status(500).send({ errors: response })
			} else {
				if (response.websiteAccessToken) {
					this.setAccessTokenCookie(res, response.websiteAccessToken)
				} else {
					this.setAccessTokenCookie(res, response.accessToken)
				}

				res.send(response)
			}
		})

		router.post(
			"/api/login_with_identity_provider",
			async (req, res, next) => {
				if (
					!this.checkReferer(req, res) ||
					!this.checkCsrfToken(
						req.headers["x-csrf-token"] as string,
						CsrfTokenContext.LoginPage
					)
				) {
					res.status(403).end()
					return
				}

				let provider = req.body.provider
				let idToken = req.body.idToken

				if (
					!["GOOGLE", "APPLE"].includes(provider) ||
					typeof idToken != "string" ||
					idToken.length == 0
				) {
					res.status(400).send({ errors: ["ID_TOKEN_INVALID"] })
					return
				}

				// Do the API request
				let response =
					await SessionsController.createSessionWithIdentityProvider(
						`
					accessToken
					websiteAccessToken
				`,
						{
							auth: this.auth,
							provider,
							idToken,
							nonce: req.body.nonce || undefined,
							firstName: req.body.firstName || undefined,
							appId: Number(req.body.appId),
							apiKey: req.body.apiKey || process.env.DAV_API_KEY,
							deviceName: req.body.deviceName,
							deviceOs: req.body.deviceOs
						}
					)

				if (Array.isArray(response)) {
					res.status(500).send({ errors: response })
				} else {
					if (response.websiteAccessToken) {
						this.setAccessTokenCookie(res, response.websiteAccessToken)
					} else {
						this.setAccessTokenCookie(res, response.accessToken)
					}

					res.send(response)
				}
			}
		)

		router.post(
			"/api/create_session_from_access_token",
			async (req, res, next) => {
				if (
					!this.checkReferer(req, res) ||
					!this.checkCsrfToken(
						req.headers["x-csrf-token"] as string,
						CsrfTokenContext.LoginPage
					)
				) {
					res.status(403).end()
					return
				}

				// Do the API request
				let response =
					await SessionsController.createSessionFromAccessToken(
						`
					accessToken
					websiteAccessToken
				`,
						{
							auth: this.auth,
							accessToken: this.getRequestCookies(req)["accessToken"],
							appId: Number(req.body.appId),
							apiKey: req.body.apiKey || process.env.DAV_API_KEY,
							deviceName: req.body.deviceName,
							deviceOs: req.body.deviceOs
						}
					)

				if (Array.isArray(response)) {
					res.status(500).send({ errors: response })
				} else {
					res.send(response)
				}
			}
		)

		router.post("/api/check_email", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.LoginPage
				)
			) {
				res.status(403).end()
				return
			}

			if (!this.allowEmailCheck(req.ip ?? "")) {
				res.status(429).send({ errors: ["TOO_MANY_REQUESTS"] })
				return
			}

			let email =
				typeof req.body.email == "string" ? req.body.email.trim() : ""

			if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
				res.status(400).send({ errors: ["EMAIL_INVALID"] })
				return
			}

			// Every user gets a login code right away, users with a password can log in with it instead
			let response = await UsersController.sendLoginCodeEmailForUser(
				`id hasPassword`,
				{
					auth: this.auth,
					email
				}
			)

			if (!Array.isArray(response)) {
				res.send({ inUse: true, hasPassword: response.hasPassword })
			} else if (response.includes("LOGIN_CODE_RECENTLY_SENT")) {
				// The code of the last minute is still valid, but the password is unknown, so the option is offered
				res.send({ inUse: true, hasPassword: true })
			} else if (response.includes("USER_DOES_NOT_EXIST")) {
				res.send({ inUse: false, hasPassword: false })
			} else {
				res.status(500).send({ errors: response })
			}
		})

		router.post("/api/send_login_code", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.LoginPage
				)
			) {
				res.status(403).end()
				return
			}

			if (!this.allowEmailCheck(req.ip ?? "")) {
				res.status(429).send({ errors: ["TOO_MANY_REQUESTS"] })
				return
			}

			let response = await UsersController.sendLoginCodeEmailForUser(`id`, {
				auth: this.auth,
				email:
					typeof req.body.email == "string" ? req.body.email.trim() : ""
			})

			if (Array.isArray(response)) {
				res.status(
					response.includes("LOGIN_CODE_RECENTLY_SENT") ? 429 : 500
				).send({ errors: response })
			} else {
				res.send({})
			}
		})

		router.post("/api/login_with_code", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.LoginPage
				)
			) {
				res.status(403).end()
				return
			}

			// Do the API request
			let response = await SessionsController.createSessionWithLoginCode(
				`
					accessToken
					websiteAccessToken
				`,
				{
					auth: this.auth,
					email: typeof req.body.email == "string" ? req.body.email : "",
					code: typeof req.body.code == "string" ? req.body.code : "",
					appId: Number(req.body.appId),
					apiKey: req.body.apiKey || process.env.DAV_API_KEY,
					deviceName: req.body.deviceName,
					deviceOs: req.body.deviceOs
				}
			)

			if (Array.isArray(response)) {
				res.status(500).send({ errors: response })
			} else {
				if (response.websiteAccessToken) {
					this.setAccessTokenCookie(res, response.websiteAccessToken)
				} else {
					this.setAccessTokenCookie(res, response.accessToken)
				}

				res.send(response)
			}
		})

		router.post("/api/signup", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.LoginPage
				)
			) {
				res.status(403).end()
				return
			}

			// Do the API request
			let response = await UsersController.createUser(
				`
					accessToken
					websiteAccessToken
				`,
				{
					auth: this.auth,
					email: req.body.email,
					firstName: req.body.firstName,
					password: req.body.password,
					appId: Number(req.body.appId),
					apiKey: req.body.apiKey || process.env.DAV_API_KEY,
					deviceName: req.body.deviceName,
					deviceOs: req.body.deviceOs
				}
			)

			if (Array.isArray(response)) {
				res.status(500).send({ errors: response })
			} else {
				if (response.websiteAccessToken) {
					this.setAccessTokenCookie(res, response.websiteAccessToken)
				} else {
					this.setAccessTokenCookie(res, response.accessToken)
				}

				res.send(response)
			}
		})

		router.post("/api/send_confirmation_email", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.UserPage
				)
			) {
				res.status(403).end()
				return
			}

			// Get the current user
			let userResponse = await this.getUser(
				this.getRequestCookies(req)["accessToken"]
			)
			if (userResponse.accessToken)
				this.setAccessTokenCookie(res, userResponse.accessToken)

			if (userResponse.user == null) {
				res.status(404).end()
				return
			}

			let response = await UsersController.sendConfirmationEmailForUser(
				`id`,
				{
					auth: this.auth,
					id: userResponse.user.id
				}
			)

			if (Array.isArray(response)) {
				res.status(500).send({ errors: response })
			} else {
				res.send(response)
			}
		})

		router.post("/api/send_password_reset_email", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.ForgotPasswordPage
				)
			) {
				res.status(403).end()
				return
			}

			let response = await UsersController.sendPasswordResetEmailForUser(
				`id`,
				{
					auth: this.auth,
					email: req.body.email
				}
			)

			if (Array.isArray(response)) {
				res.status(500).send({ errors: response })
			} else {
				res.send(response)
			}
		})

		router.post("/api/set_password", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.PasswordResetPage
				)
			) {
				res.status(403).end()
				return
			}

			let response = await UsersController.setPasswordOfUser(`id`, {
				auth: this.auth,
				id: req.body.id,
				password: req.body.password,
				passwordConfirmationToken: req.body.passwordConfirmationToken
			})

			if (Array.isArray(response)) {
				res.status(500).send({ errors: response })
			} else {
				res.send(response)
			}
		})

		router.put("/api/user", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.UserPage
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let result = await this.updateUser(accessToken, req)

			if (result.accessToken) {
				this.setAccessTokenCookie(res, result.accessToken)
			}

			if (Array.isArray(result.response)) {
				res.status(500).send({ errors: result.response })
			} else {
				res.send(result.response)
			}
		})

		router.put("/api/user/profile_image", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.UserPage
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let result = await this.setProfileImageOfUser(accessToken, req)

			if (result.accessToken) {
				this.setAccessTokenCookie(res, result.accessToken)
			}

			if (result.response == null || result.response.status == -1) {
				res.status(500).end()
			} else if (isSuccessStatusCode(result.response.status)) {
				let response = result.response as ApiResponse<{}>
				res.status(response.status).send(response.data)
			} else {
				let response = result.response as ApiErrorResponse
				res.status(response.status).send({ error: response.error })
			}
		})

		router.post("/api/checkout_session", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.UserPage
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let result = await this.createCheckoutSession(accessToken, req)

			if (result.accessToken) {
				this.setAccessTokenCookie(res, result.accessToken)
			}

			if (Array.isArray(result.response)) {
				res.status(500).send({ errors: result.response })
			} else {
				res.send(result.response)
			}
		})

		router.post("/api/customer_portal_session", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.UserPage
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let result = await this.createCustomerPortalSession(accessToken)

			if (result.accessToken) {
				this.setAccessTokenCookie(res, result.accessToken)
			}

			if (Array.isArray(result.response)) {
				res.status(500).send({ errors: result.response })
			} else {
				res.send(result.response)
			}
		})

		router.put("/api/subscription", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.UserPage
				)
			) {
				res.status(403).end()
				return
			}

			let plan = req.body.plan

			if (plan != Plan.Free && plan != Plan.Plus && plan != Plan.Pro) {
				res.status(400).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let userResponse = await this.getUser(accessToken)
			let user = userResponse.user

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			if (user == null || !user.stripeCustomerId) {
				res.status(412).end()
				return
			}

			let stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
				maxNetworkRetries: 2
			})
			let subscriptions = await stripe.subscriptions.list({
				customer: user.stripeCustomerId
			})

			if (subscriptions.data.length == 0) {
				if (plan == Plan.Free) {
					res.status(200).send({
						plan
					})
					return
				} else {
					// Create a new subscription
					await stripe.subscriptions.create({
						customer: user.stripeCustomerId,
						items: [
							{
								price:
									plan == Plan.Plus
										? process.env.STRIPE_DAV_PLUS_EUR_PLAN_ID
										: process.env.STRIPE_DAV_PRO_EUR_PLAN_ID
							}
						]
					})
				}
			} else {
				let subscription = subscriptions.data[0]

				if (plan == Plan.Free) {
					// Cancel the subscription
					await stripe.subscriptions.update(subscription.id, {
						cancel_at_period_end: true
					})
				} else {
					// Update the existing subscription
					await stripe.subscriptions.update(subscription.id, {
						items: [
							{
								id: subscription.items.data[0].id,
								price:
									plan == Plan.Plus
										? process.env.STRIPE_DAV_PLUS_EUR_PLAN_ID
										: process.env.STRIPE_DAV_PRO_EUR_PLAN_ID
							}
						],
						cancel_at_period_end: false
					})
				}
			}

			res.status(200).send({
				plan
			})
		})

		router.put("/api/subscription/cancel", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.UserPage
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let userResponse = await this.getUser(accessToken)
			let user = userResponse.user

			if (userResponse.accessToken) {
				this.setAccessTokenCookie(res, userResponse.accessToken)
			}

			if (user == null || !user.stripeCustomerId) {
				res.status(412).end()
				return
			}

			let stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
				maxNetworkRetries: 2
			})
			let subscriptions = await stripe.subscriptions.list({
				customer: user.stripeCustomerId
			})

			if (subscriptions.data.length == 0) {
				res.status(412).end()
				return
			}

			let subscription = subscriptions.data[0]

			// Cancel or continue the subscription
			await stripe.subscriptions.update(subscription.id, {
				cancel_at_period_end: !subscription.cancel_at_period_end
			})

			res.status(200).send({
				cancelAtPeriodEnd: !subscription.cancel_at_period_end
			})
		})

		router.put("/api/app/:id", async (req, res, next) => {
			if (
				!this.checkReferer(req, res) ||
				!this.checkCsrfToken(
					req.headers["x-csrf-token"] as string,
					CsrfTokenContext.DevPages
				)
			) {
				res.status(403).end()
				return
			}

			let accessToken = this.getRequestCookies(req)["accessToken"]
			let result = await this.updateApp(accessToken, req)

			if (result.accessToken) {
				this.setAccessTokenCookie(res, result.accessToken)
			}

			if (Array.isArray(result.response)) {
				res.status(500).send({ errors: result.response })
			} else {
				res.send(result.response)
			}
		})
		//#endregion

		this.express.use("/", router)
	}

	private renderPage(
		req: express.Request,
		res: express.Response,
		next: express.NextFunction,
		template: string,
		data: Record<string, any>
	) {
		// Only serializable view data crosses the server/browser boundary; credentials stay on the server.
		const page = {
			name: template.split("/")[0],
			data: JSON.parse(JSON.stringify(data)),
			path: req.url
		}
		res.setHeader("Cache-Control", "private, no-store")
		if (res.locals.pageRequest) return res.json(page)
		res.locals.page = page
		// skip the remaining routes, so /dev/:appId does not replace /dev/statistics
		next("router")
	}

	private localRedirect(value: string) {
		try {
			const base = "http://local.invalid"
			const url = new URL(value, base)
			return url.origin === base ? url.pathname + url.search + url.hash : "/"
		} catch {
			return "/"
		}
	}

	private checkReferer(req: express.Request, res: express.Response) {
		const configured = (
			process.env.BASE_URL || "http://localhost:3000"
		).split(",")
		try {
			const origin = new URL(req.get("origin") || req.get("referer") || "")
				.origin
			if (configured.some(base => new URL(base.trim()).origin === origin))
				return true
		} catch {
			/* Malformed or absent origins are rejected. */
		}
		res.sendStatus(403)
		return false
	}

	private init() {
		if (this.initialized) return
		this.initialized = true

		let environment = Environment.Development

		switch (process.env.ENV) {
			case "production":
				environment = Environment.Production
				break
			case "staging":
				environment = Environment.Staging
				break
		}

		new Dav({
			environment,
			server: true
		})

		if (
			!process.env.DAV_API_KEY ||
			!process.env.DAV_SECRET_KEY ||
			!process.env.DAV_UUID
		)
			return
		this.auth = new Auth({
			apiKey: process.env.DAV_API_KEY,
			secretKey: process.env.DAV_SECRET_KEY,
			uuid: process.env.DAV_UUID
		})
	}

	private getRequestCookies(req: express.Request) {
		const cookies: Record<string, string> = Object.create(null)
		for (const part of (req.headers.cookie || "").split(";")) {
			const separator = part.indexOf("=")
			if (separator > -1)
				cookies[part.slice(0, separator).trim()] = part
					.slice(separator + 1)
					.trim()
		}
		return cookies
	}

	private async getUser(
		accessToken: string
	): Promise<{ accessToken: string; user: UserResource }> {
		if (accessToken == null) {
			return {
				accessToken: null,
				user: null
			}
		}

		let retrieveUserResponse = await UsersController.retrieveUser(
			`
				id
				email
				firstName
				confirmed
				totalStorage
				usedStorage
				stripeCustomerId
				plan
				subscriptionStatus
				periodEnd
				dev {
					id
				}
				provider {
					id
				}
				profileImage {
					url
					etag
				}
				apps {
					total
					items {
						id
						name
						description
						published
						webLink
						googlePlayLink
						microsoftStoreLink
					}
				}
			`,
			{
				accessToken
			}
		)

		if (Array.isArray(retrieveUserResponse)) {
			accessToken = await this.handleGraphQLApiError(
				accessToken,
				retrieveUserResponse
			)

			return await this.getUser(accessToken)
		}

		return {
			accessToken,
			user: retrieveUserResponse
		}
	}

	private async getDev(
		accessToken: string
	): Promise<{ accessToken: string; dev: DevResource }> {
		if (accessToken == null) {
			return {
				accessToken: null,
				dev: null
			}
		}

		let getDevResponse = await DevsController.retrieveDev(
			`
				id
				apps {
					items {
						id
						name
						description
						webLink
						googlePlayLink
						microsoftStoreLink
						published
					}
				}
			`,
			{ accessToken }
		)

		if (Array.isArray(getDevResponse)) {
			accessToken = await this.handleGraphQLApiError(
				accessToken,
				getDevResponse
			)

			return await this.getDev(accessToken)
		}

		return {
			accessToken,
			dev: getDevResponse
		}
	}

	private async getUserSnapshots(
		accessToken: string,
		months: number
	): Promise<{
		accessToken: string
		response: List<UserSnapshotResource> | ErrorCode[]
	}> {
		if (accessToken == null) {
			return {
				accessToken: null,
				response: null
			}
		}

		let response = await UserSnapshotsController.listUserSnapshots(
			`
				items {
					time
					dailyActive
					weeklyActive
					monthlyActive
					yearlyActive
					freePlan
					plusPlan
					proPlan
					emailConfirmed
					emailUnconfirmed
					emailLogin
					googleLogin
					appleLogin
				}
			`,
			{
				accessToken,
				start: DateTime.now().startOf("day").minus({ months }).toSeconds()
			}
		)

		if (Array.isArray(response)) {
			const errorCodes = response as ErrorCode[]

			let newAccessToken = await this.handleGraphQLApiError(
				accessToken,
				errorCodes
			)

			if (newAccessToken == null) {
				return {
					accessToken,
					response: errorCodes
				}
			} else {
				return await this.getUserSnapshots(newAccessToken, months)
			}
		}

		return {
			accessToken,
			response
		}
	}

	private async getApp(
		accessToken: string,
		req: any
	): Promise<{
		accessToken: string
		response: AppResource | ErrorCode[]
	}> {
		if (accessToken == null) {
			return {
				accessToken: null,
				response: null
			}
		}

		let response = await AppsController.retrieveApp(
			`
				id
    			name
    			description
    			webLink
    			googlePlayLink
    			microsoftStoreLink
    			published
				tables {
					items {
						id
						name
					}
				}
			`,
			{
				accessToken,
				id: Number(req.params.id)
			}
		)

		if (Array.isArray(response)) {
			const errorCodes = response as ErrorCode[]

			let newAccessToken = await this.handleGraphQLApiError(
				accessToken,
				errorCodes
			)

			if (newAccessToken == null) {
				return {
					accessToken,
					response: errorCodes
				}
			} else {
				return await this.getApp(newAccessToken, req)
			}
		}

		return {
			accessToken,
			response
		}
	}

	private async getAppUserSnapshots(
		accessToken: string,
		appId: number,
		months: number
	): Promise<{
		accessToken: string
		response: List<AppUserSnapshotResource> | ErrorCode[]
	}> {
		if (accessToken == null) {
			return {
				accessToken: null,
				response: null
			}
		}

		let response = await AppUserSnapshotsController.listAppUserSnapshots(
			`
				items {
					time
					dailyActive
					weeklyActive
					monthlyActive
					yearlyActive
					freePlan
					plusPlan
					proPlan
					emailConfirmed
					emailUnconfirmed
					emailLogin
					googleLogin
					appleLogin
				}
			`,
			{
				accessToken,
				appId: appId,
				start: DateTime.now().startOf("day").minus({ months }).toSeconds()
			}
		)

		if (Array.isArray(response)) {
			const errorCodes = response as ErrorCode[]

			let newAccessToken = await this.handleGraphQLApiError(
				accessToken,
				errorCodes
			)

			if (newAccessToken == null) {
				return {
					accessToken,
					response: errorCodes
				}
			} else {
				return await this.getAppUserSnapshots(newAccessToken, appId, months)
			}
		}

		return {
			accessToken,
			response
		}
	}

	private async updateUser(
		accessToken: string,
		req: any
	): Promise<{
		accessToken: string
		response: UserResource | ErrorCode[]
	}> {
		if (accessToken == null) {
			return {
				accessToken: null,
				response: null
			}
		}

		let response = await UsersController.updateUser(
			`
				id
				email
				firstName
				confirmed
				totalStorage
				usedStorage
				dev {
					id
				}
				provider {
					id
				}
				profileImage {
					url
					etag
				}
				apps {
					total
					items {
						id
						name
						description
						published
						webLink
						googlePlayLink
						microsoftStoreLink
					}
				}
			`,
			{
				accessToken,
				firstName: req.body.firstName,
				email: req.body.email,
				password: req.body.password
			}
		)

		if (Array.isArray(response)) {
			let newAccessToken = await this.handleGraphQLApiError(
				accessToken,
				response
			)

			if (newAccessToken == null) {
				return {
					accessToken,
					response
				}
			} else {
				return await this.updateUser(newAccessToken, req)
			}
		}

		return {
			accessToken,
			response
		}
	}

	private async setProfileImageOfUser(
		accessToken: string,
		req: any
	): Promise<{
		accessToken: string
		response: ApiResponse<{}> | ApiErrorResponse
	}> {
		if (accessToken == null) {
			return {
				accessToken: null,
				response: null
			}
		}

		let response = await UsersController.uploadUserProfileImage({
			accessToken,
			contentType: req.headers["content-type"],
			data: req.body
		})

		if (!isSuccessStatusCode(response.status)) {
			let newAccessToken = await this.handleApiError(
				accessToken,
				response as ApiErrorResponse
			)

			if (newAccessToken == null) {
				return {
					accessToken,
					response
				}
			} else {
				return await this.setProfileImageOfUser(newAccessToken, req)
			}
		}

		return {
			accessToken,
			response: response as ApiResponse<User>
		}
	}

	private async createCheckoutSession(
		accessToken: string,
		req: any
	): Promise<{
		accessToken: string
		response: CheckoutSessionResource | ErrorCode[]
	}> {
		if (accessToken == null) {
			return {
				accessToken: null,
				response: null
			}
		}

		let response =
			await CheckoutSessionsController.createSubscriptionCheckoutSession(
				`url`,
				{
					accessToken,
					plan: req.body.plan,
					successUrl: req.body.successUrl,
					cancelUrl: req.body.cancelUrl
				}
			)

		if (Array.isArray(response)) {
			let newAccessToken = await this.handleGraphQLApiError(
				accessToken,
				response
			)

			if (newAccessToken == null) {
				return {
					accessToken,
					response
				}
			} else {
				return await this.createCheckoutSession(newAccessToken, req)
			}
		}

		return {
			accessToken,
			response
		}
	}

	private async createCustomerPortalSession(accessToken: string): Promise<{
		accessToken: string
		response: CustomerPortalSessionResource | ErrorCode[]
	}> {
		if (accessToken == null) {
			return {
				accessToken: null,
				response: null
			}
		}

		let response =
			await CustomerPortalSessionsController.createCustomerPortalSession(
				`url`,
				{
					accessToken
				}
			)

		if (Array.isArray(response)) {
			let newAccessToken = await this.handleGraphQLApiError(
				accessToken,
				response
			)

			if (newAccessToken == null) {
				return {
					accessToken,
					response
				}
			} else {
				return await this.createCustomerPortalSession(newAccessToken)
			}
		}

		return {
			accessToken,
			response
		}
	}

	private async updateApp(
		accessToken: string,
		req: any
	): Promise<{
		accessToken: string
		response: AppResource | ErrorCode[]
	}> {
		if (accessToken == null) {
			return {
				accessToken: null,
				response: null
			}
		}

		let response = await AppsController.updateApp(
			`
				id
    			name
    			description
    			webLink
    			googlePlayLink
    			microsoftStoreLink
    			published
			`,
			{
				accessToken,
				id: Number(req.params.id),
				name: req.body.name,
				description: req.body.description,
				webLink: req.body.webLink,
				googlePlayLink: req.body.googlePlayLink,
				microsoftStoreLink: req.body.microsoftStoreLink,
				published: req.body.published
			}
		)

		if (Array.isArray(response)) {
			let newAccessToken = await this.handleGraphQLApiError(
				accessToken,
				response
			)

			if (newAccessToken == null) {
				return {
					accessToken,
					response
				}
			} else {
				return await this.updateApp(newAccessToken, req)
			}
		}

		return {
			accessToken,
			response
		}
	}

	private async handleApiError(
		accessToken: string,
		errorResponse: ApiErrorResponse
	): Promise<string> {
		if (
			errorResponse.error == null ||
			errorResponse.error.code != "SESSION_EXPIRED"
		) {
			return null
		}

		let renewSessionResult = await SessionsController.renewSession(
			`accessToken`,
			{ accessToken }
		)

		if (Array.isArray(renewSessionResult)) {
			return null
		}

		return renewSessionResult.accessToken
	}

	private async handleGraphQLApiError(
		accessToken: string,
		errorCodes: ErrorCode[]
	) {
		if (!errorCodes.includes("SESSION_EXPIRED")) {
			return null
		}

		let renewSessionResponse = await SessionsController.renewSession(
			`accessToken`,
			{ accessToken }
		)

		if (Array.isArray(renewSessionResponse)) {
			return null
		} else {
			return renewSessionResponse.accessToken
		}
	}

	private setAccessTokenCookie(res: any, accessToken: string) {
		res.cookie(accessTokenCookieName, accessToken, {
			httpOnly: true,
			secure: process.env.ENV === "production",
			sameSite: "lax",
			maxAge: 1000 * 60 * 60 * 24 * 365
		})
	}

	/**
	 * Allows 10 email checks per client and minute.
	 * Behind a reverse proxy, "trust proxy" must be set so req.ip is the client.
	 */
	private allowEmailCheck(client: string): boolean {
		const now = Date.now()
		const windowStart = now - 60_000

		for (const [key, times] of this.emailCheckRequests) {
			if (times[times.length - 1] < windowStart)
				this.emailCheckRequests.delete(key)
		}

		const times = (this.emailCheckRequests.get(client) ?? []).filter(
			time => time >= windowStart
		)
		if (times.length >= 10) return false

		times.push(now)
		this.emailCheckRequests.set(client, times)
		return true
	}

	private addCsrfToken(context: CsrfTokenContext): string {
		const cutoff = DateTime.now().minus({ hours: 1 })
		for (const [key, stored] of Object.entries(this.csrfTokenStore)) {
			if (stored.creationDate < cutoff) delete this.csrfTokenStore[key]
		}
		let token = randomBytes(32).toString("hex")

		this.csrfTokenStore[token] = {
			creationDate: DateTime.now(),
			context
		}

		return token
	}

	private checkCsrfToken(token: string, context: CsrfTokenContext): boolean {
		if (token == null || token.length == 0) return false

		let currentDate = DateTime.now()
		let result = false

		for (let key of Object.keys(this.csrfTokenStore)) {
			let csrfToken = this.csrfTokenStore[key]
			if (csrfToken == null) continue

			if (csrfToken.creationDate.plus({ hours: 1 }) < currentDate) {
				// Remove the token
				delete this.csrfTokenStore[key]
				continue
			}

			if (csrfToken.context == context && key == token) {
				result = true
				break
			}
		}

		return result
	}
}
