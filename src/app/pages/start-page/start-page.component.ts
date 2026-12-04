import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from "@angular/core"
import { RouterLink } from "@angular/router"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import {
	faArrowDown,
	faArrowRight,
	faArrowsRotate,
	faArrowUpRight,
	faCircleUser,
	faCloud,
	faStar
} from "@fortawesome/pro-regular-svg-icons"
import { PageStore } from "../../page-data"
import { davApps, microsoftStoreLink } from "../../dav-apps"

@Component({
	selector: "app-start-page",
	imports: [FaIconComponent, RouterLink],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./start-page.component.html",
	styleUrl: "./start-page.component.scss"
})
export class StartPageComponent {
	readonly store = inject(PageStore)
	// Apps with a product page link there, the others directly to the app
	readonly apps = davApps.map(app => ({
		...app,
		link: app.page || app.web || microsoftStoreLink(app.microsoft),
		linkLabel: app.web
			? new URL(app.web).host.replace(/^www\./, "")
			: "Microsoft Store"
	}))
	readonly faArrowDown = faArrowDown
	readonly faArrowRight = faArrowRight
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
