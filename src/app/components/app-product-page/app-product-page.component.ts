import {
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	ElementRef,
	inject,
	input,
	viewChild
} from "@angular/core"
import { NgTemplateOutlet } from "@angular/common"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import { IconDefinition } from "@fortawesome/fontawesome-svg-core"
import {
	faChevronLeft,
	faChevronRight
} from "@fortawesome/pro-regular-svg-icons"
import { PageStore } from "../../page-data"
import { DavApp, googlePlayLink } from "../../dav-apps"

export interface ProductFeature {
	/** Prefix of the {key}Title and {key}Text locale entries */
	key: string
	icon: IconDefinition
}

export interface ProductScreenshot {
	src: string
	width: number
	height: number
}

/**
 * Product page of a dav app: hero with the store badges, features,
 * screenshot gallery and a call to action.
 * The locale needs heroTitle, heroLead, openWebApp, getOnGooglePlay,
 * featuresOverline, featuresTitle, the feature texts, galleryTitle, galleryLead,
 * galleryPrevious, galleryNext, screenshotAlts, ctaTitle and ctaText.
 */
@Component({
	selector: "app-product-page",
	imports: [FaIconComponent, NgTemplateOutlet],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./app-product-page.component.html",
	styleUrl: "./app-product-page.component.scss"
})
export class AppProductPageComponent {
	readonly store = inject(PageStore)
	readonly davApp = input.required<DavApp>({ alias: "app" })
	readonly pageLocale = input.required<any>({ alias: "locale" })
	/** App icon, shown next to the app name; the first letter is shown without one */
	readonly icon = input<string>()
	readonly features = input.required<ProductFeature[]>()
	readonly screenshots = input.required<ProductScreenshot[]>()
	readonly faChevronLeft = faChevronLeft
	readonly faChevronRight = faChevronRight
	private readonly gallery = viewChild<ElementRef<HTMLElement>>("gallery")

	get googlePlayLink(): string {
		return (
			googlePlayLink(this.davApp().google) +
			"&pcampaignid=MKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1"
		)
	}

	/** Screenshots wider than a phone screen (like 2:3) are shown larger */
	get wideScreenshots(): boolean {
		const first = this.screenshots()[0]
		return first != null && first.height / first.width < 1.6
	}

	/** Desktop screenshots in landscape format */
	get landscapeScreenshots(): boolean {
		const first = this.screenshots()[0]
		return first != null && first.width > first.height
	}

	text(key: string): string {
		return this.pageLocale()[key]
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
