import {
	afterNextRender,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	DestroyRef,
	effect,
	ElementRef,
	inject,
	Injector,
	signal,
	viewChild
} from "@angular/core"
import { ActivatedRoute } from "@angular/router"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import {
	faArrowRightFromBracket,
	faCamera,
	faCreditCard,
	faIdCard,
	faStar,
	faUser
} from "@fortawesome/pro-regular-svg-icons"
import { PricingComponent } from "../../components/pricing/pricing.component"
import { errorText, fieldValue, leavePage, PageStore } from "../../page-data"
import type Cropper from "cropperjs"

@Component({
	selector: "app-user-page",
	imports: [PricingComponent, FaIconComponent],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./user-page.component.html",
	styleUrl: "./user-page.component.scss"
})
export class UserPageComponent {
	readonly store = inject(PageStore)
	readonly faArrowRightFromBracket = faArrowRightFromBracket
	readonly faCamera = faCamera
	readonly faCreditCard = faCreditCard
	readonly faIdCard = faIdCard
	readonly faStar = faStar
	readonly faUser = faUser
	private readonly injector = inject(Injector)
	readonly section = signal("general")
	readonly busy = signal(false)
	/** The setting that is being saved, its button shows a progress ring */
	readonly saving = signal<"firstName" | "email" | "password">(null)
	readonly error = signal("")
	readonly success = signal("")
	readonly pendingPlan = signal<string>(null)
	/** Keeps the texts of the dialog while it closes */
	private dialogPlan: string = null
	/** The plan whose checkout is being opened, its button shows a progress ring */
	readonly choosingPlan = signal<string>(null)
	readonly cropVisible = signal(false)
	readonly cropContainer =
		viewChild<ElementRef<HTMLDivElement>>("cropContainer")
	readonly value = fieldValue
	readonly user = signal<any>({ ...this.store.page().data.user })
	private cropper: Cropper
	private destroyed = false
	private imageUrl = ""
	firstName = this.user().FirstName || ""
	email = ""
	password = ""
	confirmation = ""
	get locale() {
		return this.store.locale().userPage
	}
	get data() {
		return this.store.page().data
	}
	get planName(): string {
		const plan = (this.user().Plan ?? "FREE") as string
		return plan.charAt(0) + plan.slice(1).toLowerCase()
	}
	get planStatus(): string {
		if (this.user().Plan === "FREE") return this.locale.plans.statusFree
		return this.user().SubscriptionStatus === "ENDING"
			? this.locale.plans.statusEnding
			: this.locale.plans.statusActive
	}
	get cardBrand(): string {
		const brand: string = this.data.card?.brand ?? ""
		return brand.charAt(0).toUpperCase() + brand.slice(1)
	}

	/** Switches the tab and keeps the section in the URL */
	openSection(section: "general" | "plans") {
		this.section.set(section)
		history.replaceState(
			history.state,
			"",
			location.pathname + (section === "plans" ? "#plans" : "")
		)
	}

	private showToast(text: string) {
		const Toast = customElements.get("dav-toast") as any
		if (Toast == null) return

		const toast = document.createElement("dav-toast") as any
		toast.text = text
		toast.paddingBottom = 16
		Toast.show(toast)
		// show() positions the toast absolutely; keep it in the viewport while scrolling
		toast.style.position = "fixed"
		toast.style.zIndex = "1000"
	}

	logout() {
		window.location.assign("/logout")
	}

	constructor() {
		const route = inject(ActivatedRoute)
		const destroy = inject(DestroyRef)
		// The server renders the general tab as active, it does not know the
		// hash. Lit keeps that markup while it hydrates the tab bar items, so
		// the section follows the hash only after they have hydrated.
		const host: HTMLElement = inject(ElementRef).nativeElement
		afterNextRender(async () => {
			await customElements.whenDefined("dav-tab-bar-item")
			await Promise.all(
				[...host.querySelectorAll<any>("dav-tab-bar-item")].map(
					item => item.updateComplete
				)
			)
			if (this.destroyed) return
			const sub = route.fragment.subscribe(fragment =>
				this.section.set(fragment === "plans" ? "plans" : "general")
			)
			destroy.onDestroy(() => sub.unsubscribe())
		})
		destroy.onDestroy(() => {
			this.destroyed = true
			this.clearCrop()
		})
		// success messages are shown as a toast at the bottom of the window
		effect(() => {
			const text = this.success()
			if (text && typeof document !== "undefined") this.showToast(text)
		})
		afterNextRender(() => {
			if (this.data.showUpgradeSuccessMessage)
				this.success.set(this.locale.plans.changePlanSuccessMessage)
		})
	}

	/**
	 * Runs the work while busy is true. Work that leaves the page returns
	 * "leaving", then busy stays true until the browser has left the page.
	 */
	async action(work: () => Promise<void | "leaving">) {
		if (this.busy()) return
		this.busy.set(true)
		this.error.set("")
		this.success.set("")
		try {
			if ((await work()) !== "leaving") this.busy.set(false)
		} catch (error) {
			this.error.set(errorText(error, this.store.locale()))
			this.busy.set(false)
		}
	}

	async save(field: "firstName" | "email" | "password") {
		if (field === "firstName" && !this.firstName.trim())
			return this.error.set(this.locale.errors.firstNameTooShort)
		if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email))
			return this.error.set(this.locale.errors.emailInvalid)
		if (
			field === "password" &&
			(!this.password || this.password !== this.confirmation)
		)
			return this.error.set(
				this.locale.errors.passwordConfirmationNotMatching
			)
		this.saving.set(field)
		await this.action(async () => {
			await this.store.request("PUT", "/api/user", { [field]: this[field] })
			this.success.set(this.locale.messages[field + "UpdateMessage"])
			if (field === "firstName") {
				this.user.update(user => ({ ...user, FirstName: this.firstName }))
				this.store.user.set(this.user())
			}
			if (field === "password") this.password = this.confirmation = ""
		})
		this.saving.set(null)
	}

	sendConfirmation() {
		return this.action(async () => {
			await this.store.request("POST", "/api/send_confirmation_email")
			this.success.set(this.locale.messages.sendConfirmationEmailMessage)
		})
	}
	portal() {
		return this.action(async () => {
			const result = await this.store.request(
				"POST",
				"/api/customer_portal_session"
			)
			leavePage(result.url, this.busy)
			return "leaving"
		})
	}
	cancelSubscription() {
		return this.action(async () => {
			const result = await this.store.request(
				"PUT",
				"/api/subscription/cancel"
			)
			this.user.update(user => ({
				...user,
				SubscriptionStatus: result.cancelAtPeriodEnd ? "ENDING" : "ACTIVE"
			}))
			this.success.set(
				(result.cancelAtPeriodEnd
					? this.locale.plans.cancelSubscriptionSuccessMessage
					: this.locale.plans.continueSubscriptionSuccessMessage
				).replace("{0}", this.data.periodEndDate || "")
			)
		})
	}
	/** Texts of the dialog that confirms the change to the pending plan */
	get planDialog(): { header: string; description: string } {
		const d = this.locale.plans.changePlanDialog
		switch (this.pendingPlan() ?? this.dialogPlan) {
			case "PRO":
				return {
					header: d.upgradeProHeader,
					description: d.upgradeProDescription
				}
			case "PLUS":
				return {
					header: d.downgradePlusHeader,
					description: d.downgradePlusDescription
				}
			default:
				return {
					header: d.downgradeFreeHeader,
					description: d.downgradeFreeDescription.replace(
						"{0}",
						this.data.periodEndDate || ""
					)
				}
		}
	}

	/**
	 * Users on the free plan go straight to the Stripe checkout,
	 * a change of an existing subscription is confirmed in a dialog first
	 */
	choosePlan(plan: string) {
		if (this.user().Plan !== "FREE") {
			this.dialogPlan = plan
			return this.pendingPlan.set(plan)
		}
		this.choosingPlan.set(plan)
		return this.action(async () => {
			try {
				const result = await this.store.request(
					"POST",
					"/api/checkout_session",
					{
						plan,
						successUrl: `${location.origin}/user?plan=${plan}#plans`,
						cancelUrl: `${location.origin}/user#plans`
					}
				)
				leavePage(result.url, this.busy)
				return "leaving"
			} catch (error) {
				this.choosingPlan.set(null)
				throw error
			}
		})
	}

	/**
	 * Changes the subscription in place. Stripe reports the change to the dav
	 * API with a webhook, so a reload could still show the old plan.
	 */
	async confirmPlan() {
		const plan = this.pendingPlan()
		if (!plan) return
		await this.action(async () => {
			await this.store.request("PUT", "/api/subscription", { plan })
			if (plan === "FREE") {
				this.user.update(user => ({
					...user,
					SubscriptionStatus: "ENDING"
				}))
				this.success.set(
					this.locale.plans.cancelSubscriptionSuccessMessage.replace(
						"{0}",
						this.data.periodEndDate || ""
					)
				)
			} else {
				this.user.update(user => ({
					...user,
					Plan: plan,
					SubscriptionStatus: "ACTIVE"
				}))
				this.success.set(this.locale.plans.changePlanSuccessMessage)
			}
			this.store.user.set(this.user())
		})
		// an error is shown on the page, behind the dialog it could not be seen
		this.pendingPlan.set(null)
	}

	async selectImage(event: Event) {
		const input = event.target as HTMLInputElement
		const file = input.files?.[0]
		input.value = ""
		if (!file) return
		if (
			!["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
			file.size > 2 * 1024 * 1024
		)
			return this.error.set(this.locale.errors.profileImageFileTooLarge)
		await this.action(async () => {
			this.clearCrop()
			const { default: Cropper } = await import("cropperjs")
			this.imageUrl = URL.createObjectURL(file)
			const image = new Image()
			image.src = this.imageUrl
			image.alt = this.locale.general.profileImageAlt
			await image.decode()
			this.cropContainer().nativeElement.append(image)
			this.cropVisible.set(true)
			// Cropper measures its container, so wait until Angular opens the dialog.
			await new Promise<void>(resolve =>
				afterNextRender(() => resolve(), { injector: this.injector })
			)
			this.cropper = new Cropper(image, {
				container: this.cropContainer().nativeElement
			})
			await this.cropper.getCropperImage().$ready()
			const selection = this.cropper.getCropperSelection()
			if (selection) {
				selection.aspectRatio = 1
				selection.initialCoverage = 0.9
			}
		})
	}

	uploadCrop() {
		return this.action(async () => {
			const canvas = await this.cropper
				.getCropperSelection()
				.$toCanvas({ width: 512, height: 512 })
			const blob = await new Promise<Blob>((resolve, reject) =>
				canvas.toBlob(
					value =>
						value
							? resolve(value)
							: reject(new Error("Image export failed")),
					"image/png"
				)
			)
			await this.store.request("PUT", "/api/user/profile_image", blob)
			this.user.update(user => ({
				...user,
				ProfileImage: canvas.toDataURL()
			}))
			this.cropVisible.set(false)
			this.clearCrop()
			this.success.set(this.locale.messages.profileImageUpdateMessage)
		})
	}
	closeCrop() {
		this.cropVisible.set(false)
		this.clearCrop()
	}
	private clearCrop() {
		this.cropContainer()?.nativeElement.replaceChildren()
		if (this.imageUrl) URL.revokeObjectURL(this.imageUrl)
		this.imageUrl = ""
	}
}
