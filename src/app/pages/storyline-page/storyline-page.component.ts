import { Component, inject } from "@angular/core"
import {
	faBell,
	faBookmark,
	faCloud,
	faCompass,
	faNewspaper,
	faStar
} from "@fortawesome/pro-regular-svg-icons"
import { AppProductPageComponent } from "../../components/app-product-page/app-product-page.component"
import { PageStore } from "../../page-data"
import { findDavApp } from "../../dav-apps"

/** Product page of Storyline with features, screenshots and the web app badge */
@Component({
	selector: "app-storyline-page",
	imports: [AppProductPageComponent],
	template: `
		<app-product-page
			[app]="app"
			[locale]="store.locale().storylinePage"
			icon="/assets/images/storyline/icon.png"
			[features]="features"
			[screenshots]="screenshots"
		/>
	`
})
export class StorylinePageComponent {
	readonly store = inject(PageStore)
	readonly app = findDavApp("Storyline")
	readonly features = [
		{ key: "feed", icon: faNewspaper },
		{ key: "follow", icon: faStar },
		{ key: "discover", icon: faCompass },
		{ key: "notifications", icon: faBell },
		{ key: "bookmarks", icon: faBookmark },
		{ key: "sync", icon: faCloud }
	]
	readonly screenshots = [1, 2, 3].map(n => ({
		src: `/assets/images/storyline/screenshot${n}.webp`,
		width: 720,
		height: 1080
	}))
}
