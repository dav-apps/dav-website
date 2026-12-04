import { Component, inject } from "@angular/core"
import {
	faBookOpen,
	faBooks,
	faCloud,
	faCompass,
	faMoon
} from "@fortawesome/pro-regular-svg-icons"
import { AppProductPageComponent } from "../../components/app-product-page/app-product-page.component"
import { PageStore } from "../../page-data"
import { findDavApp } from "../../dav-apps"

/** Product page of PocketLib with features, screenshots and the store badges */
@Component({
	selector: "app-pocketlib-page",
	imports: [AppProductPageComponent],
	template: `
		<app-product-page
			[app]="app"
			[locale]="store.locale().pocketlibPage"
			icon="/assets/images/pocketlib/icon.png"
			[features]="features"
			[screenshots]="screenshots"
		/>
	`
})
export class PocketlibPageComponent {
	readonly store = inject(PageStore)
	readonly app = findDavApp("PocketLib")
	readonly features = [
		{ key: "epub", icon: faBookOpen },
		{ key: "store", icon: faBooks },
		{ key: "sync", icon: faCloud },
		{ key: "night", icon: faMoon },
		{ key: "discover", icon: faCompass }
	]
	readonly screenshots = [1, 2, 3, 4, 5].map(n => ({
		src: `/assets/images/pocketlib/screenshot${n}.webp`,
		width: 720,
		height: 1280
	}))
}
