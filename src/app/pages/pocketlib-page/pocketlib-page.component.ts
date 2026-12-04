import {
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	inject,
	viewChild
} from "@angular/core"
import { NgTemplateOutlet } from "@angular/common"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import {
	faBookOpen,
	faBooks,
	faChevronLeft,
	faChevronRight,
	faCloud,
	faCompass,
	faMoon
} from "@fortawesome/pro-regular-svg-icons"
import { PageStore } from "../../page-data"
import { findDavApp, googlePlayLink } from "../../dav-apps"

/** Product page of PocketLib with features, screenshots and the store badges */
@Component({
	selector: "app-pocketlib-page",
	imports: [FaIconComponent, NgTemplateOutlet],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./pocketlib-page.component.html",
	styleUrl: "./pocketlib-page.component.scss"
})
export class PocketlibPageComponent {
	readonly store = inject(PageStore)
	readonly app = findDavApp("PocketLib")
	readonly googlePlayLink =
		googlePlayLink(this.app.google) +
		"&pcampaignid=MKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1"
	readonly faChevronLeft = faChevronLeft
	readonly faChevronRight = faChevronRight
	readonly features = [
		{ key: "epub", icon: faBookOpen },
		{ key: "store", icon: faBooks },
		{ key: "sync", icon: faCloud },
		{ key: "night", icon: faMoon },
		{ key: "discover", icon: faCompass }
	]
	readonly screenshots = [1, 2, 3, 4, 5]
	private readonly gallery = viewChild<ElementRef<HTMLElement>>("gallery")

	get locale() {
		return this.store.locale().pocketlibPage
	}

	text(key: string): string {
		return this.locale[key]
	}

	/** Scrolls the screenshot gallery by about one screenshot */
	scrollGallery(direction: 1 | -1) {
		const gallery = this.gallery()?.nativeElement
		if (gallery == null) return

		const item = gallery.querySelector("figure")
		const step = (item?.getBoundingClientRect().width ?? 300) + 24
		gallery.scrollBy({ left: direction * step, behavior: "smooth" })
	}
}
