import { Component, inject } from "@angular/core"
import {
	faCloud,
	faFolderOpen,
	faHeart,
	faKeyboard,
	faMusic,
	faSpeaker
} from "@fortawesome/pro-regular-svg-icons"
import { AppProductPageComponent } from "../../components/app-product-page/app-product-page.component"
import { PageStore } from "../../page-data"
import { findDavApp } from "../../dav-apps"

/** Product page of UniversalSoundboard with features, screenshots and the Microsoft Store badge */
@Component({
	selector: "app-universalsoundboard-page",
	imports: [AppProductPageComponent],
	template: `
		<app-product-page
			[app]="app"
			[locale]="store.locale().universalsoundboardPage"
			icon="/assets/images/universalsoundboard/icon.png"
			[features]="features"
			[screenshots]="screenshots"
		/>
	`
})
export class UniversalsoundboardPageComponent {
	readonly store = inject(PageStore)
	readonly app = findDavApp("UniversalSoundboard")
	readonly features = [
		{ key: "sounds", icon: faMusic },
		{ key: "categories", icon: faFolderOpen },
		{ key: "favourites", icon: faHeart },
		{ key: "hotkeys", icon: faKeyboard },
		{ key: "output", icon: faSpeaker },
		{ key: "sync", icon: faCloud }
	]
	readonly screenshots = [1, 2, 3, 4].map(n => ({
		src: `/assets/images/universalsoundboard/screenshot${n}.webp`,
		width: 1280,
		height: 720
	}))
}
