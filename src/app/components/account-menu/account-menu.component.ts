import {
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	inject,
	input,
	signal
} from "@angular/core"
import { Router } from "@angular/router"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import {
	faArrowRightFromBracket,
	faCircleUser,
	faCode
} from "@fortawesome/pro-regular-svg-icons"
import { faCircleUser as faCircleUserSolid } from "@fortawesome/pro-solid-svg-icons"
import { PageStore } from "../../page-data"

/**
 * The profile button at the top right when logged in. It opens a dav-flyout
 * with the account page, the developer dashboard and log out; the flyout
 * dismisses itself on a click outside, a click on an item or Escape.
 */
@Component({
	selector: "app-account-menu",
	imports: [FaIconComponent],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./account-menu.component.html",
	styleUrl: "./account-menu.component.scss"
})
export class AccountMenuComponent {
	readonly store = inject(PageStore)
	readonly router = inject(Router)
	/** The user object comes either converted (FirstName) or as the raw resource (firstName) */
	readonly user = input.required<any>()
	readonly open = signal(false)
	readonly faArrowRightFromBracket = faArrowRightFromBracket
	readonly faCircleUser = faCircleUser
	readonly faCircleUserSolid = faCircleUserSolid
	readonly faCode = faCode

	get locale() {
		return this.store.locale().navbarComponent
	}

	get firstName(): string {
		return this.user().FirstName || this.user().firstName || ""
	}

	get email(): string {
		return this.user().Email || this.user().email || ""
	}

	get profileImage(): string {
		return this.user().ProfileImage || this.user().profileImage?.url || ""
	}

	get isDev(): boolean {
		return Boolean(this.user().Dev || this.user().dev)
	}

	navigate(url: string) {
		this.open.set(false)
		void this.router.navigateByUrl(url)
	}

	logout() {
		this.open.set(false)
		window.location.assign("/logout")
	}
}
