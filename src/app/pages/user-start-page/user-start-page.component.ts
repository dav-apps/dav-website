import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from "@angular/core"
import { NgTemplateOutlet } from "@angular/common"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import {
	faArrowUpRight,
	faCloud,
	faStar
} from "@fortawesome/pro-regular-svg-icons"
import { PageStore } from "../../page-data"
import {
	DavApp,
	davApps,
	findDavApp,
	googlePlayLink,
	microsoftStoreLink
} from "../../dav-apps"

interface AppCard {
	key: string
	name: string
	description: string
	known: DavApp
	/** Initial letter for apps without a screenshot */
	initial: string
	tint: string
	web: string
	microsoft: string
	google: string
}

/** The start page of a logged in user: their apps with all links, and more dav apps */
@Component({
	selector: "app-user-start-page",
	imports: [FaIconComponent, NgTemplateOutlet],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./user-start-page.component.html",
	styleUrl: "./user-start-page.component.scss"
})
export class UserStartPageComponent {
	readonly store = inject(PageStore)
	readonly faArrowUpRight = faArrowUpRight
	readonly faCloud = faCloud
	readonly faStar = faStar
	readonly tints = ["tint-primary", "tint-secondary", "tint-tertiary", "tint-neutral"]

	get locale() {
		return this.store.locale().userStartPage
	}

	get user(): any {
		return this.store.page().data.user ?? {}
	}

	/** The apps the user is logged in to */
	get apps(): AppCard[] {
		return (this.user.Apps ?? []).map((app: any, index: number) => {
			const known = findDavApp(app.Name)

			return {
				key: `user-${app.Id}`,
				name: app.Name,
				// The localized short description of a known app, otherwise the one from the API
				description: known
					? this.store.locale().startPage[known.description]
					: app.Description,
				known,
				initial: (app.Name ?? "?").charAt(0).toUpperCase(),
				tint: known?.tint ?? this.tints[index % this.tints.length],
				web: app.WebLink || known?.web || "",
				microsoft:
					app.MicrosoftStoreLink ||
					(known?.microsoft ? microsoftStoreLink(known.microsoft) : ""),
				google:
					app.GooglePlayLink ||
					(known?.google ? googlePlayLink(known.google) : "")
			}
		})
	}

	/** Known dav apps the user does not use yet */
	get moreApps(): AppCard[] {
		const used = this.apps.map(app => app.known?.name)

		return davApps
			.filter(app => !used.includes(app.name))
			.map(app => ({
				key: `more-${app.name}`,
				name: app.name,
				description: this.store.locale().startPage[app.description],
				known: app,
				initial: app.name.charAt(0),
				tint: app.tint,
				web: app.web,
				microsoft: app.microsoft ? microsoftStoreLink(app.microsoft) : "",
				google: app.google ? googlePlayLink(app.google) : ""
			}))
	}

	get planName(): string {
		const plan = (this.user.Plan ?? "FREE") as string
		return plan.charAt(0) + plan.slice(1).toLowerCase()
	}

	get storagePercent(): number {
		const total = this.user.TotalStorage ?? 0
		if (total <= 0) return 0
		return Math.min(100, ((this.user.UsedStorage ?? 0) / total) * 100)
	}

	get storageText(): string {
		return this.locale.storageUsed
			.replace("{0}", this.formatBytes(this.user.UsedStorage ?? 0))
			.replace("{1}", this.formatBytes(this.user.TotalStorage ?? 0))
	}

	open(url: string) {
		window.open(url, "_blank", "noopener")
	}

	private formatBytes(bytes: number): string {
		const lang = this.store.locale().lang
		const gb = bytes / 1_000_000_000

		if (gb >= 1) {
			return `${gb.toLocaleString(lang, { maximumFractionDigits: 1 })} GB`
		}

		return `${(bytes / 1_000_000).toLocaleString(lang, { maximumFractionDigits: 0 })} MB`
	}
}
