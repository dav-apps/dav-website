import {
	inject,
	Injectable,
	makeStateKey,
	REQUEST_CONTEXT,
	signal,
	TransferState,
	WritableSignal
} from "@angular/core"
import { DOCUMENT } from "@angular/common"
import { HttpClient, HttpErrorResponse } from "@angular/common/http"
import { ResolveFn, Router } from "@angular/router"
import { firstValueFrom } from "rxjs"
import { getLocale } from "../locales"

export interface PageData {
	name: string
	path: string
	data: Record<string, any>
}
const PAGE_STATE = makeStateKey<PageData>("dav-page")

@Injectable({ providedIn: "root" })
export class PageStore {
	private readonly http = inject(HttpClient)
	private readonly transfer = inject(TransferState)
	private readonly initial = (
		inject(REQUEST_CONTEXT, { optional: true }) as { page?: PageData }
	)?.page
	private readonly document = inject(DOCUMENT)
	readonly page = signal<PageData>(null)
	readonly locale = signal(getLocale("en"))
	readonly user = signal<any>(null)

	async load(path: string): Promise<PageData | { redirect: string }> {
		let page: PageData
		if (this.initial) {
			page = this.initial
			this.transfer.set(PAGE_STATE, page)
		} else if (this.transfer.hasKey(PAGE_STATE)) {
			page = this.transfer.get(PAGE_STATE, null)
			this.transfer.remove(PAGE_STATE)
		} else {
			try {
				const response = await firstValueFrom(
					this.http.get<PageData | { redirect: string }>("/api/page", {
						params: { path },
						transferCache: false
					})
				)
				if ("redirect" in response) return response
				page = response
			} catch (error) {
				page =
					error instanceof HttpErrorResponse &&
					typeof error.error?.name === "string" &&
					error.error?.data
						? error.error
						: {
								name: "unavailable",
								path,
								data: { lang: this.locale().lang }
							}
			}
		}
		this.page.set(page)
		this.locale.set(getLocale(page.data.lang || "en"))
		this.document.documentElement.lang = this.locale().lang
		this.user.set(page.data.user)
		return page
	}

	async request<T = any>(
		method: string,
		path: string,
		body?: unknown
	): Promise<T> {
		return firstValueFrom(
			this.http.request<T>(method, path, {
				body,
				headers: { "X-CSRF-TOKEN": this.page()?.data.csrfToken || "" },
				transferCache: false
			})
		)
	}
}

export const pageResolver: ResolveFn<PageData> = async (_route, state) => {
	const store = inject(PageStore)
	const router = inject(Router)
	const result = await store.load(state.url)
	if ("redirect" in result) {
		const { RedirectCommand } = await import("@angular/router")
		return new RedirectCommand(router.parseUrl(result.redirect))
	}
	return result
}

/**
 * Loads the given URL while busy stays true, so buttons remain disabled until
 * the browser has left the page. When the page is restored from the
 * back/forward cache, busy is reset. A URL that only differs in the hash
 * reloads the page, because assigning it would not load anything.
 */
export function leavePage(url: string, busy: WritableSignal<boolean>) {
	busy.set(true)
	window.addEventListener(
		"pageshow",
		event => {
			if (event.persisted) busy.set(false)
		},
		{ once: true }
	)

	const target = new URL(url, location.href)
	if (
		target.origin === location.origin &&
		target.pathname === location.pathname &&
		target.search === location.search
	) {
		history.replaceState(history.state, "", target.href)
		location.reload()
	} else {
		location.assign(target.href)
	}
}

export function fieldValue(event: Event): string {
	return (event as CustomEvent<{ value: string }>).detail.value
}

export function errorText(error: any, locale: any): string {
	if (error.status === 401 || error.status === 403)
		return locale.misc.expiredSessionDialog.description
	const codes = error.error?.errors
	if (codes?.includes("LOGIN_CODE_RECENTLY_SENT"))
		return locale.loginPage.errors.codeRecentlySent
	if (error.status === 429) return locale.loginPage.errors.tooManyRequests
	if (
		codes?.includes("PASSWORD_INCORRECT") ||
		codes?.includes("USER_DOES_NOT_EXIST")
	)
		return locale.loginPage.errors.loginFailed
	const messages: Record<string, string> = {
		FIRST_NAME_TOO_SHORT: locale.signupPage.errors.firstNameTooShort,
		FIRST_NAME_TOO_LONG: locale.signupPage.errors.firstNameTooLong,
		PASSWORD_TOO_SHORT: locale.signupPage.errors.passwordTooShort,
		PASSWORD_TOO_LONG: locale.signupPage.errors.passwordTooLong,
		EMAIL_INVALID: locale.signupPage.errors.emailInvalid,
		EMAIL_ALREADY_IN_USE: locale.signupPage.errors.emailTaken,
		ID_TOKEN_INVALID: locale.loginPage.errors.identityLoginFailed,
		IDENTITY_PROVIDER_NOT_AVAILABLE:
			locale.loginPage.errors.identityLoginFailed,
		IDENTITY_EMAIL_NOT_VERIFIED:
			locale.loginPage.errors.identityEmailNotVerified,
		LOGIN_CODE_INCORRECT: locale.loginPage.errors.codeIncorrect,
		LOGIN_CODE_EXPIRED: locale.loginPage.errors.codeExpired
	}
	return (
		codes
			?.map((code: string) => messages[code])
			.filter(Boolean)
			.join(" ") || locale.misc.messages.errorMessage
	)
}

/** The device model from the User-Agent Client Hints, if the browser provides it */
export async function getUserAgentModel(): Promise<string | null> {
	const data = (navigator as any).userAgentData
	if (!data) return null
	try {
		const { model } = await data.getHighEntropyValues(["model"])
		return model || null
	} catch {
		return null
	}
}

/** The platform with its version from the User-Agent Client Hints, e.g. "Windows 15.0.0" */
export async function getUserAgentPlatform(): Promise<string | null> {
	const data = (navigator as any).userAgentData
	if (!data) return null
	try {
		const { platform, platformVersion } = await data.getHighEntropyValues([
			"platform",
			"platformVersion"
		])
		if (!platform) return null
		return platformVersion ? `${platform} ${platformVersion}` : platform
	} catch {
		return null
	}
}
