import {
	afterNextRender,
	Component,
	CUSTOM_ELEMENTS_SCHEMA,
	DestroyRef,
	ElementRef,
	inject,
	input,
	signal,
	viewChild
} from "@angular/core"
import { NgTemplateOutlet } from "@angular/common"
import { FaIconComponent } from "@fortawesome/angular-fontawesome"
import {
	faArrowLeft,
	faArrowRight,
	faArrowUpRight,
	faLink,
	faPen,
	faRocket,
	faTable,
	faChartLine,
	faDesktop,
	faGlobe,
	faMobile
} from "@fortawesome/pro-regular-svg-icons"
import { errorText, fieldValue, PageStore } from "../../page-data"
import { findDavApp } from "../../dav-apps"
import type { Chart } from "chart.js"

interface LegendItem {
	label: string
	value: number
	/** Share of the sum of all items */
	share: number
	/** Categorical color slot, --series-1 to --series-4 */
	slot: number
}

const planKeys = ["freePlan", "plusPlan", "proPlan"]
const planNames = ["Free", "Plus", "Pro"]
const activeKeys = ["daily", "weekly", "monthly", "yearly"]
const loginMethodKeys = ["emailLogin", "googleLogin", "appleLogin"]

@Component({
	selector: "app-developer",
	imports: [FaIconComponent, NgTemplateOutlet],
	schemas: [CUSTOM_ELEMENTS_SCHEMA],
	templateUrl: "./developer.component.html",
	styleUrl: "./developer.component.scss"
})
export class DeveloperComponent {
	readonly store = inject(PageStore)
	readonly mode = input("dashboard")
	readonly app = signal<any>(null)
	readonly busy = signal(false)
	readonly error = signal("")
	readonly editing = signal(false)
	readonly publishing = signal(false)
	readonly snapshots = signal<any[]>([])
	readonly months = signal(1)
	readonly value = fieldValue
	readonly faArrowLeft = faArrowLeft
	readonly faArrowRight = faArrowRight
	readonly faArrowUpRight = faArrowUpRight
	readonly faLink = faLink
	readonly faPen = faPen
	readonly faRocket = faRocket
	readonly faTable = faTable
	private readonly host = inject(ElementRef)
	readonly faChartLine = faChartLine
	readonly faDesktop = faDesktop
	readonly faGlobe = faGlobe
	readonly faMobile = faMobile
	readonly usersCanvas =
		viewChild<ElementRef<HTMLCanvasElement>>("usersCanvas")
	readonly activeCanvas =
		viewChild<ElementRef<HTMLCanvasElement>>("activeCanvas")
	readonly plansCanvas =
		viewChild<ElementRef<HTMLCanvasElement>>("plansCanvas")
	readonly confirmationsCanvas = viewChild<ElementRef<HTMLCanvasElement>>(
		"confirmationsCanvas"
	)
	readonly loginMethodsCanvas =
		viewChild<ElementRef<HTMLCanvasElement>>("loginMethodsCanvas")
	private charts: Chart[] = []
	private destroyed = false
	edit: Record<string, string> = {}
	readonly fields = [
		"name",
		"description",
		"webLink",
		"googlePlayLink",
		"microsoftStoreLink"
	]
	get locale() {
		return this.store.locale()
	}
	get appId() {
		return this.store.page().path.split("?")[0].split("/")[2]
	}
	/** The apps of the developer, on the dashboard */
	get devApps(): any[] {
		return this.store.page().data.dev?.Apps ?? []
	}
	get publishedCount(): number {
		return this.devApps.filter(app => app.Published).length
	}
	/** Icon of a known dav app, the dashboard shows the first letter for others */
	appIcon(name: string): string {
		const app = findDavApp(name)
		return app ? `/assets/images/${app.name.toLowerCase()}/icon.png` : null
	}
	/** The links of the app on the app page, with the platform icons of the dashboard */
	get appLinks() {
		const app = this.app() ?? {}
		const a = this.locale.appPage.editAppDialog
		return [
			{
				key: "web",
				label: a.webLinkTextfieldLabel,
				url: app.WebLink,
				icon: faGlobe
			},
			{
				key: "microsoft",
				label: a.microsoftStoreLinkTextfieldLabel,
				url: app.MicrosoftStoreLink,
				icon: faDesktop
			},
			{
				key: "google",
				label: a.googlePlayLinkTextfieldLabel,
				url: app.GooglePlayLink,
				icon: faMobile
			}
		]
	}
	get statistics() {
		return this.mode().includes("statistics")
	}

	constructor() {
		const destroy = inject(DestroyRef)
		destroy.onDestroy(() => {
			this.destroyed = true
			this.charts.forEach(chart => chart.destroy())
		})
		afterNextRender(() => {
			// the dashboard gets its apps with the page, it loads nothing
			if (this.mode() !== "dashboard") this.load()
			const redraw = () => {
				if (this.statistics && !this.busy()) void this.drawCharts()
			}
			const observer = new MutationObserver(redraw)
			observer.observe(document.documentElement, {
				attributes: true,
				attributeFilter: ["data-theme"]
			})
			const media = matchMedia("(prefers-color-scheme: dark)")
			media.addEventListener("change", redraw)
			destroy.onDestroy(() => {
				observer.disconnect()
				media.removeEventListener("change", redraw)
			})
		})
	}

	async load() {
		this.busy.set(true)
		this.error.set("")
		try {
			if (this.mode() === "app" || this.mode() === "app-statistics")
				this.app.set(
					await this.store.request("GET", `/api/app/${this.appId}`)
				)
			if (this.statistics) {
				const path =
					this.mode() === "app-statistics"
						? `/api/app/${this.appId}/user_snapshots`
						: "/api/user_snapshots"
				const data = await this.store.request<any[]>(
					"GET",
					`${path}?months=${this.months()}`
				)
				this.snapshots.set(
					[...data].sort(
						(a, b) =>
							new Date(a.time).getTime() - new Date(b.time).getTime()
					)
				)
				await this.drawCharts()
			}
		} catch (error) {
			this.error.set(errorText(error, this.locale))
		} finally {
			this.busy.set(false)
		}
	}

	openEdit() {
		for (const field of this.fields)
			this.edit[field] =
				this.app()[field[0].toUpperCase() + field.slice(1)] || ""
		this.editing.set(true)
	}

	requestPublish(event: Event) {
		;(event.target as HTMLElement & { checked: boolean }).checked =
			this.app().Published
		this.publishing.set(true)
	}

	async save(published?: boolean) {
		if (this.busy()) return
		if (
			published === undefined &&
			(!this.edit["name"]?.trim() || !this.edit["description"]?.trim())
		)
			return this.error.set(
				this.locale.appPage.editAppDialog.errors.nameTooShort
			)
		this.busy.set(true)
		this.error.set("")
		try {
			const body = published === undefined ? this.edit : { published }
			await this.store.request("PUT", `/api/app/${this.appId}`, body)
			this.editing.set(false)
			this.publishing.set(false)
			await this.load()
		} catch (error) {
			this.error.set(errorText(error, this.locale))
		} finally {
			this.busy.set(false)
		}
	}

	/** Key figures of the latest snapshot, compared with the first one of the period */
	get kpis() {
		const data = this.snapshots()
		const first = data[0]
		const last = data.at(-1)
		if (last == null) return null

		const users = (s: any) => s.freePlan + s.plusPlan + s.proPlan
		const paying = last.plusPlan + last.proPlan
		const emails = last.emailConfirmed + last.emailUnconfirmed
		return {
			users: users(last),
			usersDelta: users(last) - users(first),
			monthlyActive: last.monthlyActive,
			monthlyActiveDelta: last.monthlyActive - first.monthlyActive,
			paying,
			payingShare: users(last) ? paying / users(last) : 0,
			confirmed: last.emailConfirmed,
			confirmedShare: emails ? last.emailConfirmed / emails : 0
		}
	}

	/** The period of the snapshots, like "1. Nov. 2026 – 4. Dez. 2026" */
	get rangeText(): string {
		const data = this.snapshots()
		if (data.length == 0) return ""
		const date = (s: any) =>
			new Date(s.time).toLocaleDateString(this.locale.lang, {
				day: "numeric",
				month: "short",
				year: "numeric"
			})
		return `${date(data[0])} – ${date(data.at(-1))}`
	}

	private legendItems(
		entries: { label: string; value: number }[]
	): LegendItem[] {
		const total = entries.reduce((sum, entry) => sum + entry.value, 0)
		return entries.map((entry, index) => ({
			...entry,
			slot: index + 1,
			share: total ? entry.value / total : 0
		}))
	}

	get userLegend(): LegendItem[] {
		const last = this.snapshots().at(-1) ?? {}
		return this.legendItems(
			planKeys.map((key, i) => ({
				label: planNames[i],
				value: last[key] ?? 0
			}))
		)
	}

	get activeLegend(): LegendItem[] {
		const last = this.snapshots().at(-1) ?? {}
		return this.legendItems(
			activeKeys.map(key => ({
				label: this.locale.statisticsPage[key],
				value: last[key + "Active"] ?? 0
			}))
		)
	}

	get planLegend(): LegendItem[] {
		return this.userLegend
	}

	get confirmationLegend(): LegendItem[] {
		const last = this.snapshots().at(-1) ?? {}
		const t = this.locale.statisticsPage
		return this.legendItems([
			{ label: t.confirmed, value: last.emailConfirmed ?? 0 },
			{ label: t.unconfirmed, value: last.emailUnconfirmed ?? 0 }
		])
	}

	/** Each user counts once: only with the email, or with the provider linked first */
	get loginMethodLegend(): LegendItem[] {
		const last = this.snapshots().at(-1) ?? {}
		const t = this.locale.statisticsPage
		return this.legendItems(
			loginMethodKeys.map(key => ({
				label: t[key],
				value: last[key] ?? 0
			}))
		)
	}

	format(value: number): string {
		return (value ?? 0).toLocaleString(this.locale.lang)
	}

	percent(value: number): string {
		return (value ?? 0).toLocaleString(this.locale.lang, {
			style: "percent",
			maximumFractionDigits: 1
		})
	}

	/** Change in the period, like "+12 im Zeitraum" */
	deltaText(delta: number): string {
		const sign = delta > 0 ? "+" : delta < 0 ? "−" : "±"
		return this.locale.statisticsPage.inPeriod.replace(
			"{0}",
			sign + this.format(Math.abs(delta))
		)
	}

	async drawCharts() {
		const { Chart } = await import("chart.js/auto")
		if (this.destroyed) return
		this.charts.forEach(chart => chart.destroy())
		this.charts = []
		const data = this.snapshots()
		if (data.length == 0) return

		// colors come from the CSS variables, which switch with the theme
		const style = getComputedStyle(this.host.nativeElement)
		const color = (name: string) => style.getPropertyValue(name).trim()
		const series = [1, 2, 3, 4].map(slot => color(`--series-${slot}`))
		const text = color("--chart-text")
		const grid = color("--chart-grid")
		const surface = color("--chart-surface")
		const font = {
			family: getComputedStyle(document.body).fontFamily,
			size: 12
		}

		const labels = data.map(item =>
			new Date(item.time).toLocaleDateString(this.locale.lang, {
				day: "numeric",
				month: "short"
			})
		)
		const tooltip = {
			backgroundColor: color("--chart-tooltip"),
			titleColor: color("--chart-tooltip-text"),
			bodyColor: color("--chart-tooltip-text"),
			titleFont: { ...font, weight: 600 },
			bodyFont: font,
			padding: 10,
			cornerRadius: 8,
			boxPadding: 4,
			usePointStyle: true,
			callbacks: {
				label: (context: any) =>
					` ${context.dataset.label ?? context.label}: ${this.format(context.parsed.y ?? context.parsed)}`
			}
		}

		const line = (
			element: ElementRef<HTMLCanvasElement>,
			entries: { label: string; values: number[] }[],
			stacked: boolean
		) => {
			this.charts.push(
				new Chart(element.nativeElement, {
					type: "line",
					data: {
						labels,
						datasets: entries.map((entry, i) => ({
							label: entry.label,
							data: entry.values,
							borderColor: series[i],
							backgroundColor: stacked ? series[i] + "33" : series[i],
							pointBackgroundColor: series[i],
							pointBorderColor: surface,
							borderWidth: 2,
							fill: stacked ? (i == 0 ? "origin" : "-1") : false,
							pointRadius: 0,
							pointHoverRadius: 5,
							pointHoverBorderWidth: 2,
							tension: 0.25
						}))
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						interaction: { mode: "index", intersect: false },
						plugins: { legend: { display: false }, tooltip },
						scales: {
							x: {
								ticks: {
									color: text,
									font,
									maxTicksLimit: 7,
									maxRotation: 0,
									// leaves out labels that would touch on small screens
									autoSkipPadding: 16
								},
								grid: { display: false },
								border: { color: grid }
							},
							y: {
								stacked,
								beginAtZero: true,
								ticks: {
									color: text,
									font,
									maxTicksLimit: 5,
									precision: 0,
									callback: (value: string | number) =>
										this.format(Number(value))
								},
								grid: { color: grid },
								border: { display: false }
							}
						}
					}
				})
			)
		}

		// stacked by plan, the top line is the total number of users
		line(
			this.usersCanvas(),
			planKeys.map((key, i) => ({
				label: planNames[i],
				values: data.map(s => s[key])
			})),
			true
		)
		line(
			this.activeCanvas(),
			activeKeys.map(key => ({
				label: this.locale.statisticsPage[key],
				values: data.map(s => s[key + "Active"])
			})),
			false
		)

		const donut = (
			element: ElementRef<HTMLCanvasElement>,
			items: LegendItem[]
		) =>
			this.charts.push(
				new Chart(element.nativeElement, {
					type: "doughnut",
					data: {
						labels: items.map(item => item.label),
						datasets: [
							{
								data: items.map(item => item.value),
								backgroundColor: items.map((_, i) => series[i]),
								// 2px gap in the surface color between the segments
								borderColor: surface,
								borderWidth: 2,
								borderRadius: 4,
								hoverOffset: 4
							}
						]
					},
					options: {
						responsive: true,
						maintainAspectRatio: false,
						cutout: "68%",
						plugins: { legend: { display: false }, tooltip }
					}
				})
			)
		donut(this.plansCanvas(), this.planLegend)
		donut(this.confirmationsCanvas(), this.confirmationLegend)
		donut(this.loginMethodsCanvas(), this.loginMethodLegend)
	}
}
