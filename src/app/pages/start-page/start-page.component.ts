import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from "@angular/core"
import { RouterLink } from "@angular/router"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import {
	faArrowDown,
	faArrowsRotate,
	faArrowUpRight,
	faCircleUser,
	faCloud,
	faStar
} from "@fortawesome/pro-regular-svg-icons"
import { PageStore } from "../../page-data"

@Component({
	selector: "app-start-page",
	imports: [FaIconComponent, RouterLink],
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
	readonly faArrowDown = faArrowDown
	readonly faArrowUpRight = faArrowUpRight
	readonly features = [
		{ key: "sync", icon: faArrowsRotate },
		{ key: "cloud", icon: faCloud },
		{ key: "login", icon: faCircleUser },
		{ key: "plans", icon: faStar }
	]

	description(key: string) {
		return this.store.locale().startPage[key]
	}

	scrollToApps() {
		document.getElementById("apps")?.scrollIntoView({ behavior: "smooth" })
	}
}
