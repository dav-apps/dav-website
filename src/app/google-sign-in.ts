const scriptUrl = "https://accounts.google.com/gsi/client"
let scriptPromise: Promise<any> = null

/** Loads the Google Identity Services script once and resolves with google.accounts.id */
function loadGoogleIdentityServices(): Promise<any> {
	scriptPromise ??= new Promise((resolve, reject) => {
		const script = document.createElement("script")
		script.src = scriptUrl
		script.async = true
		script.onload = () => resolve((window as any).google.accounts.id)
		script.onerror = () => {
			scriptPromise = null
			script.remove()
			reject(new Error("Google Identity Services could not be loaded"))
		}
		document.head.appendChild(script)
	})
	return scriptPromise
}

/**
 * Renders the button "Continue with Google" into the element.
 * onCredential receives the id token after the user signed in at Google.
 */
export async function renderGoogleButton(
	element: HTMLElement,
	options: {
		clientId: string
		lang: string
		onCredential: (idToken: string) => void
	}
) {
	const id = await loadGoogleIdentityServices()
	id.initialize({
		client_id: options.clientId,
		ux_mode: "popup",
		callback: (response: { credential: string }) =>
			options.onCredential(response.credential)
	})
	id.renderButton(element, {
		type: "standard",
		theme: matchMedia("(prefers-color-scheme: dark)").matches
			? "filled_black"
			: "outline",
		size: "large",
		shape: "pill",
		text: "continue_with",
		logo_alignment: "center",
		// Google allows 200 to 400 pixels
		width: Math.min(Math.max(element.clientWidth, 200), 400),
		locale: options.lang
	})
}
