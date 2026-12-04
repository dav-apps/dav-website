import { Component, inject } from "@angular/core"
import {
	faBell,
	faCalendarDays,
	faCalendarPlus,
	faCloud,
	faEye,
	faTags
} from "@fortawesome/pro-regular-svg-icons"
import { AppProductPageComponent } from "../../components/app-product-page/app-product-page.component"
import { PageStore } from "../../page-data"
import { findDavApp } from "../../dav-apps"

/** Product page of Calendo with features, screenshots and the store badges */
@Component({
	selector: "app-calendo-page",
	imports: [AppProductPageComponent],
	template: `
		<app-product-page
			[app]="app"
			[locale]="store.locale().calendoPage"
			icon="/assets/images/calendo/icon.png"
			[features]="features"
			[screenshots]="screenshots"
		/>
	`
})
export class CalendoPageComponent {
	readonly store = inject(PageStore)
	readonly app = findDavApp("Calendo")
	readonly features = [
		{ key: "create", icon: faCalendarPlus },
		{ key: "overview", icon: faEye },
		{ key: "calendar", icon: faCalendarDays },
		{ key: "labels", icon: faTags },
		{ key: "reminders", icon: faBell },
		{ key: "sync", icon: faCloud }
	]
	readonly screenshots = [1, 2, 3].map(n => ({
		src: `/assets/images/calendo/screenshot${n}.webp`,
		width: 720,
		height: 1080
	}))
}
