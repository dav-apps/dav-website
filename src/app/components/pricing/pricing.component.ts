import {
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	inject,
	input,
	output
} from "@angular/core"
import { Router } from "@angular/router"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import { faCheck, faMinus } from "@fortawesome/pro-regular-svg-icons"
import { PageStore } from "../../page-data"

type PlanKey = "free" | "plus" | "pro"

interface FeatureGroup {
	/** App name; the general features have none */
	app?: string
	icon?: string
	features: {
		label: (locale: any) => string
		/** Plans that include the feature */
		plans: PlanKey[]
	}[]
}

/** The three dav plans as cards with their features, grouped by app */
@Component({
	selector: "app-pricing",
	imports: [FaIconComponent],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./pricing.component.html",
	styleUrl: "./pricing.component.scss"
})
export class PricingComponent {
	readonly store = inject(PageStore)
	private readonly router = inject(Router)
	/** Shows buttons to change the plan, on the user page */
	readonly selectable = input(false)
	readonly currentPlan = input("FREE")
	/** The subscription ends, choosing Free again would change nothing */
	readonly ending = input(false)
	readonly busy = input(false)
	/** The plan whose button shows a progress ring */
	readonly loadingPlan = input<string>(null)
	readonly choose = output<string>()
	readonly faCheck = faCheck
	readonly faMinus = faMinus
	readonly plans: { key: PlanKey; name: string; value: string }[] = [
		{ key: "free", name: "Free", value: "FREE" },
		{ key: "plus", name: "Plus", value: "PLUS" },
		{ key: "pro", name: "Pro", value: "PRO" }
	]
	readonly groups: FeatureGroup[] = [
		{
			features: [
				{ label: l => l.accessData, plans: ["free", "plus", "pro"] },
				{ label: l => l.noAds, plans: ["free", "plus", "pro"] }
			]
		},
		{
			app: "Storyline",
			icon: "/assets/images/storyline/icon.png",
			features: [
				{
					label: l => l.storyline.articleSummariesFeature,
					plans: ["plus", "pro"]
				},
				{
					label: l => l.storyline.feedPersonalizationFeature,
					plans: ["plus", "pro"]
				}
			]
		},
		{
			app: "PocketLib",
			icon: "/assets/images/pocketlib/icon.png",
			features: [{ label: l => l.pocketlib.freeShipping, plans: ["pro"] }]
		},
		{
			app: "UniversalSoundboard",
			icon: "/assets/images/universalsoundboard/icon.png",
			features: [
				{
					label: l => l.universalsoundboard.outputDeviceFeature,
					plans: ["plus", "pro"]
				},
				{
					label: l => l.universalsoundboard.hotkeyFeature,
					plans: ["plus", "pro"]
				}
			]
		}
	]

	get locale() {
		return this.store.locale().misc.pricing
	}

	get planLocale() {
		return this.store.locale().userPage.plans
	}

	openUserPlans() {
		void this.router.navigateByUrl("/user#plans")
	}

	signup() {
		void this.router.navigateByUrl("/login")
	}
}
