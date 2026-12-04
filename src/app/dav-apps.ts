/** The dav apps with their screenshots, shown on the start page and the user start page */
export interface DavApp {
	name: string
	/** Image in /assets/images */
	image: string
	/** Key of the short description in the startPage locale */
	description: string
	/** Gradient behind the screenshot */
	tint: "tint-primary" | "tint-secondary" | "tint-tertiary" | "tint-neutral"
	/** Desktop screenshot, shown completely instead of cut off like a phone */
	wide: boolean
	web: string
	/** Product id in the Microsoft Store */
	microsoft: string
	/** Package name in Google Play */
	google: string
	width: number
	height: number
	/** Product page on this website, if the app has one */
	page?: string
}

export const davApps: DavApp[] = [
	{
		name: "PocketLib",
		image: "PocketLibScreenshot.png",
		description: "pocketlibDescription",
		tint: "tint-primary",
		wide: false,
		web: "https://pocketlib.app",
		microsoft: "9PGMTP14CLJW",
		google: "app.dav.pocketlib",
		width: 400,
		height: 790,
		page: "/pocketlib"
	},
	{
		name: "Calendo",
		image: "CalendoScreenshot.png",
		description: "calendoDescription",
		tint: "tint-neutral",
		wide: false,
		web: "https://calendo.dav-apps.tech",
		microsoft: "9MVL99JVT1SS",
		google: "app.dav.calendo",
		width: 400,
		height: 790,
		page: "/calendo"
	},
	{
		name: "Storyline",
		image: "StorylineScreenshot.png",
		description: "storylineDescription",
		tint: "tint-tertiary",
		wide: false,
		web: "https://storyline.press/",
		microsoft: "",
		google: "",
		width: 400,
		height: 790,
		page: "/storyline"
	},
	{
		name: "UniversalSoundboard",
		image: "UniversalSoundboardScreenshot.jpg",
		description: "universalSoundboardDescription",
		tint: "tint-secondary",
		wide: true,
		web: "",
		microsoft: "9NBLGGH51005",
		google: "",
		width: 800,
		height: 570,
		page: "/universalsoundboard"
	}
]

/** The known app with the given name, ignoring case and spaces */
export function findDavApp(name: string): DavApp {
	const key = (name ?? "").replace(/\s/g, "").toLowerCase()
	return davApps.find(app => app.name.toLowerCase() == key) ?? null
}

export const microsoftStoreLink = (id: string) =>
	`https://apps.microsoft.com/detail/${id}`

export const googlePlayLink = (id: string) =>
	`https://play.google.com/store/apps/details?id=${id}`
