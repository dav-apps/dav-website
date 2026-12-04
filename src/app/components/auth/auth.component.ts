import {
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	inject,
	OnInit,
	input,
	signal
} from "@angular/core"
import { ActivatedRoute, RouterLink } from "@angular/router"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import { faCheck, faChevronRight, faUser } from "@fortawesome/pro-regular-svg-icons"
import {
	errorText,
	fieldValue,
	getUserAgentModel,
	getUserAgentPlatform,
	leavePage,
	PageStore
} from "../../page-data"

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
	/** login mode: ask for the email first, then show the password or the signup form */
	readonly step = signal<"email" | "password" | "signup" | null>(null)
	readonly busy = signal(false)
	readonly error = signal("")
	/** The URL with the access token of an app with its own scheme, which the page stays open after */
	readonly appUrl = signal("")
	readonly value = fieldValue
	readonly faCheck = faCheck
	readonly faChevronRight = faChevronRight
	readonly faUser = faUser
	firstName = ""
	email = ""
	password = ""
	confirmation = ""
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
	get signupLocale(): any {
		return this.store.locale().signupPage
	}
	get title() {
		return this.step() === "password"
			? this.locale.passwordTitle
			: this.step() === "signup"
				? this.locale.signupTitle
				: this.locale.title
	}
	get actionLabel() {
		return this.step() === "email"
			? this.locale.continue
			: this.step() === "password"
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
		this.confirmation = ""
		this.error.set("")
		this.step.set("email")
	}

	/** Checks whether the email belongs to an account and shows the next step */
	private async checkEmail() {
		const l = this.store.locale()
		this.busy.set(true)
		this.error.set("")
		try {
			const result = await this.store.request<{ inUse: boolean }>(
				"POST",
				"/api/check_email",
				{ email: this.email.trim() }
			)
			this.step.set(result.inUse ? "password" : "signup")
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
			if (step === "signup" && !this.firstName.trim())
				return this.error.set(l.signupPage.errors.firstNameMissing)
			if (this.mode() !== "forgot" && !this.password)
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
		const query = this.route.snapshot.queryParamMap
		const endpoint = existing
			? "create_session_from_access_token"
			: this.mode() === "forgot"
				? "send_password_reset_email"
				: this.mode() === "reset"
					? "set_password"
					: step === "signup"
						? "signup"
						: "login"
		try {
			const result = await this.store.request("POST", "/api/" + endpoint, {
				firstName: this.firstName.trim(),
				email: this.email.trim(),
				password: this.password,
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
				url.searchParams.set("accessToken", result.accessToken)
				if (["http:", "https:"].includes(url.protocol)) {
					leavePage(url.href, this.busy)
				} else {
					// The browser hands an app scheme over to the app and stays on this page
					this.appUrl.set(url.href)
					this.openApp()
					this.busy.set(false)
					// Only works for a tab that was opened by a script
					window.close()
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
		} catch (error) {
			this.error.set(errorText(error, l))
			this.busy.set(false)
		}
	}
}
