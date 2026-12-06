import {
	afterRenderEffect,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	inject,
	OnInit,
	input,
	signal,
	viewChild
} from "@angular/core"
import { ActivatedRoute, RouterLink } from "@angular/router"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import {
	faCheck,
	faChevronRight,
	faUser
} from "@fortawesome/pro-regular-svg-icons"
import {
	errorText,
	fieldValue,
	getUserAgentModel,
	getUserAgentPlatform,
	leavePage,
	PageStore
} from "../../page-data"
import { renderGoogleButton } from "../../google-sign-in"

@Component({
	selector: "app-auth",
	imports: [RouterLink, FaIconComponent],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./auth.component.html",
	styleUrl: "./auth.component.scss"
})
export class AuthComponent implements OnInit {
	readonly store = inject(PageStore)
	readonly route = inject(ActivatedRoute)
	readonly mode = input<"login" | "forgot" | "reset">("login")
	/** login mode: ask for the email first, then show the password, the login code or the signup form */
	readonly step = signal<"email" | "password" | "code" | "signup" | null>(null)
	readonly busy = signal(false)
	/** Whether the user can log in with the password instead of the login code */
	readonly hasPassword = signal(false)
	readonly error = signal("")
	/** Shown after a new login code was sent */
	readonly info = signal("")
	/** The URL with the access token of an app with its own scheme, which the page stays open after */
	readonly appUrl = signal("")
	readonly value = fieldValue
	readonly faCheck = faCheck
	readonly faChevronRight = faChevronRight
	readonly faUser = faUser
	readonly googleButton = viewChild<ElementRef<HTMLElement>>("googleButton")
	/** Hides the login with Google, if its script could not be loaded */
	readonly googleUnavailable = signal(false)
	firstName = ""
	email = ""
	password = ""
	code = ""
	confirmation = ""
	constructor() {
		afterRenderEffect(() => {
			const element = this.googleButton()?.nativeElement
			if (element == null || element.hasChildNodes()) return

			renderGoogleButton(element, {
				clientId: this.googleClientId,
				lang: this.store.locale().lang,
				onCredential: idToken => this.loginWithIdentityProvider(idToken)
			}).catch(() => this.googleUnavailable.set(true))
		})
	}

	ngOnInit() {
		if (this.mode() === "login") this.step.set("email")
	}

	get locale(): any {
		const l = this.store.locale()
		return this.mode() === "login"
			? l.loginPage
			: this.mode() === "forgot"
				? l.forgotPasswordPage
				: l.passwordResetPage
	}
	/** Whether the page was opened by an app to create a session for it */
	get appLogin() {
		return this.route.snapshot.queryParamMap.has("redirectUrl")
	}
	/** An app asks for a session while the user is already logged in on the website */
	get quickLogin() {
		return (
			this.mode() === "login" &&
			this.step() === "email" &&
			this.store.user() != null &&
			this.route.snapshot.queryParamMap.has("appId")
		)
	}
	/** The user object comes either converted (FirstName) or as the raw resource (firstName) */
	get userFirstName(): string {
		const user = this.store.user()
		return user?.FirstName || user?.firstName || ""
	}
	get userEmail(): string {
		const user = this.store.user()
		return user?.Email || user?.email || ""
	}
	get userProfileImage(): string {
		const user = this.store.user()
		return user?.ProfileImage || user?.profileImage?.url || ""
	}
	/** The OAuth client id of the login with Google, missing if it is not configured */
	get googleClientId(): string | null {
		return this.store.page()?.data.googleClientId || null
	}
	get signupLocale(): any {
		return this.store.locale().signupPage
	}
	get title() {
		return this.step() === "password"
			? this.locale.passwordTitle
			: this.step() === "code"
				? this.locale.codeTitle
				: this.step() === "signup"
					? this.locale.signupTitle
					: this.locale.title
	}
	get actionLabel() {
		return this.step() === "email"
			? this.locale.continue
			: this.step() === "password" || this.step() === "code"
				? this.locale.login
				: this.step() === "signup"
					? this.signupLocale.signup
					: this.mode() === "forgot"
						? this.locale.send
						: this.locale.save
	}

	openApp() {
		location.href = this.appUrl()
	}

	changeEmail() {
		this.password = ""
		this.code = ""
		this.confirmation = ""
		this.error.set("")
		this.info.set("")
		this.step.set("email")
	}

	/** Checks whether the email belongs to an account and shows the next step */
	private async checkEmail() {
		const l = this.store.locale()
		this.busy.set(true)
		this.error.set("")
		try {
			// Sends a login code right away to every existing user
			const result = await this.store.request<{
				inUse: boolean
				hasPassword: boolean
			}>("POST", "/api/check_email", { email: this.email.trim() })
			this.hasPassword.set(result.inUse && result.hasPassword)
			this.step.set(result.inUse ? "code" : "signup")
		} catch (error) {
			this.error.set(errorText(error, l))
		} finally {
			this.busy.set(false)
		}
	}

	/** Switches between the login with the code and the login with the password */
	switchLoginMethod() {
		this.password = ""
		this.code = ""
		this.error.set("")
		this.info.set("")
		this.step.set(this.step() === "code" ? "password" : "code")
	}

	/** Sends a new login code to the email */
	async resendCode() {
		if (this.busy()) return
		const l = this.store.locale()
		this.busy.set(true)
		this.error.set("")
		this.info.set("")
		try {
			await this.store.request("POST", "/api/send_login_code", {
				email: this.email.trim()
			})
			this.info.set(this.locale.codeSent)
		} catch (error) {
			this.error.set(errorText(error, l))
		} finally {
			this.busy.set(false)
		}
	}

	async submit(existing = false) {
		if (this.busy()) return
		const l = this.store.locale()
		const step = this.step()
		if (!existing) {
			if (
				this.mode() !== "reset" &&
				step !== "password" &&
				step !== "signup" &&
				!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())
			)
				return this.error.set(l.signupPage.errors.emailInvalid)
			if (step === "email") return this.checkEmail()
			if (step === "code" && !this.code.trim())
				return this.error.set(l.loginPage.errors.codeMissing)
			if (step === "signup" && !this.firstName.trim())
				return this.error.set(l.signupPage.errors.firstNameMissing)
			if (this.mode() !== "forgot" && step !== "code" && !this.password)
				return this.error.set(l.signupPage.errors.passwordMissing)
			if (
				(step === "signup" || this.mode() === "reset") &&
				this.password !== this.confirmation
			)
				return this.error.set(
					l.signupPage.errors.passwordConfirmationNotMatching
				)
		}
		this.busy.set(true)
		this.error.set("")
		this.info.set("")
		const query = this.route.snapshot.queryParamMap
		const endpoint = existing
			? "create_session_from_access_token"
			: this.mode() === "forgot"
				? "send_password_reset_email"
				: this.mode() === "reset"
					? "set_password"
					: step === "signup"
						? "signup"
						: step === "code"
							? "login_with_code"
							: "login"
		try {
			const result = await this.store.request("POST", "/api/" + endpoint, {
				firstName: this.firstName.trim(),
				email: this.email.trim(),
				password: this.password,
				code: this.code.trim(),
				appId: Number(query.get("appId")) || 4,
				apiKey: query.get("apiKey") || undefined,
				id: Number(query.get("userId")),
				passwordConfirmationToken: query.get("passwordConfirmationToken"),
				deviceName: await getUserAgentModel(),
				deviceOs: await getUserAgentPlatform()
			})
			if (this.mode() === "forgot") {
				leavePage("/?message=passwordReset", this.busy)
				return
			}
			if (this.mode() === "reset") {
				leavePage("/?message=changePassword", this.busy)
				return
			}
			this.finishLogin(result.accessToken)
		} catch (error) {
			this.error.set(errorText(error, l))
			this.busy.set(false)
		}
	}

	/** Logs in with the id token of Google */
	async loginWithIdentityProvider(idToken: string) {
		if (this.busy()) return
		const query = this.route.snapshot.queryParamMap
		this.busy.set(true)
		this.error.set("")
		try {
			const result = await this.store.request(
				"POST",
				"/api/login_with_identity_provider",
				{
					provider: "GOOGLE",
					idToken,
					appId: Number(query.get("appId")) || 4,
					apiKey: query.get("apiKey") || undefined,
					deviceName: await getUserAgentModel(),
					deviceOs: await getUserAgentPlatform()
				}
			)
			this.finishLogin(result.accessToken)
		} catch (error) {
			this.error.set(errorText(error, this.store.locale()))
			this.busy.set(false)
		}
	}

	/** Hands the access token to the app that asked for it, or opens the website */
	private finishLogin(accessToken: string) {
		const query = this.route.snapshot.queryParamMap
		const callback = query.get("redirectUrl")
		if (callback) {
			const url = new URL(callback)
			// Apps may use their own schemes (e.g. ms-app:), so only block the ones that run code
			if (
				["javascript:", "data:", "vbscript:", "blob:"].includes(
					url.protocol
				)
			)
				throw new Error("Invalid redirect URL")
			url.searchParams.set("accessToken", accessToken)
			if (["http:", "https:"].includes(url.protocol)) {
				leavePage(url.href, this.busy)
			} else {
				// The browser hands an app scheme over to the app and stays on this page
				this.appUrl.set(url.href)
				this.openApp()
				this.busy.set(false)
			}
		} else {
			const url = new URL(query.get("redirect") || "/", location.origin)
			leavePage(
				url.origin === location.origin
					? url.pathname + url.search + (url.hash || location.hash)
					: "/",
				this.busy
			)
		}
		// every successful request leaves the page, so busy stays true
	}
}
