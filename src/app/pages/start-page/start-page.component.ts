import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from "@angular/core"
import { RouterLink } from "@angular/router"
import { PageStore } from "../../page-data"

@Component({
	selector: "app-start-page",
	imports: [RouterLink],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./start-page.component.html",
	styleUrl: "./start-page.component.scss"
})
export class StartPageComponent {
	readonly store = inject(PageStore)
	readonly apps = [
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
			height: 790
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
			height: 790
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
			height: 790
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
			height: 570
		}
	].map(app => ({
		...app,
		link: app.web || `https://apps.microsoft.com/detail/${app.microsoft}`,
		linkLabel: app.web
			? new URL(app.web).host.replace(/^www\./, "")
			: "Microsoft Store"
	}))
	readonly features = [
		{
			key: "sync",
			paths: [
				"M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8",
				"M21 4v5h-5M3 20v-5h5"
			]
		},
		{
			key: "cloud",
			paths: ["M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6 1.5A3.8 3.8 0 0 1 17.5 18z"]
		},
		{
			key: "login",
			paths: ["M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z", "M4 21a8 8 0 0 1 16 0"]
		},
		{
			key: "plans",
			paths: [
				"M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"
			]
		}
	]

	description(key: string) {
		return this.store.locale().startPage[key]
	}

	scrollToApps() {
		document.getElementById("apps")?.scrollIntoView({ behavior: "smooth" })
	}
}
