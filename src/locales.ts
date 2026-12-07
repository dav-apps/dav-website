//#region en
const enDefaults = {
	lang: "en",
	startPage: {
		title: "dav is a modern platform of connected apps and services",
		heroTitle: "Apps that work together. On all your devices.",
		getStarted: "Get started",
		discoverApps: "Discover apps",
		appsTitle: "Our apps",
		appsLead:
			"Every app stands on its own – your dav Account turns them into one system.",
		storylineDescription:
			"All your news in one place – from many sources, in one personal feed.",
		pocketlibDescription:
			"A simple, modern ebook reader with a large selection of free literature.",
		universalSoundboardDescription:
			"Your own soundboard: sort sounds and music into categories and save your favourites.",
		calendoDescription:
			"Appointments, todos and timely reminders – all in one clear app.",
		accountOverline: "The dav Account",
		accountTitle: "One account. All apps. Every device.",
		accountLead:
			"Log in once and your library, your feed, your sounds and your appointments are wherever you are.",
		startNow: "Start now",
		syncTitle: "Seamlessly in sync",
		syncText:
			"Reading progress, feed and todos are always up to date on your phone, tablet and PC.",
		cloudTitle: "Safe in the cloud",
		cloudText:
			"Your data is backed up – a new device is ready to go in minutes.",
		loginTitle: "One login for everything",
		loginText:
			"No password chaos: your dav Account opens every app on the platform.",
		plansTitle: "More with Plus & Pro",
		plansText:
			"With dav Pro you get all books in the PocketLib Store and every feature.",
		comparePlans: "Compare plans",
		learnMore: "Learn more",
		ctaTitle: "Ready to get started?",
		ctaText: "Create your free dav Account and use all apps right away."
	},
	userStartPage: {
		title: "Your Apps",
		welcomeTitle: "Hi {0}!",
		welcomeMessage:
			"You're not using any app right now. Log in to one of the dav apps with your dav Account and it will show up here.",
		lead: "All apps you use with your dav Account – on every device.",
		plan: "Plan",
		storage: "Storage",
		storageUsed: "{0} of {1} used",
		managePlan: "Manage plan",
		openApp: "Open",
		tryApp: "Try it",
		moreAppsTitle: "More apps",
		moreAppsLead: "Your dav Account works here as well – just log in."
	},
	contactPage: {
		title: "Contact",
		germany: "Germany"
	},
	privacyPage: {
		title: "Privacy Policy",
		intro: "The protection of your privacy is very important for us. This is the reason why we collect as less data as possible. This page is intended to inform you what information we collect and how we use that information.",
		section1: {
			header: "Information you provide",
			text1: `
				In our apps you are able to add specific data and files.
				When you log in to our apps, the data and files you've added are automatically uploaded to our servers.
				Your app data is stored securely on our servers and not shared with third parties.
			`,
			text2: `
				When you use our services you will be asked to provide specific information about you, like your email address.
				We only ask you for the information that is necessary to provide our services.
				Metadata like this is the only information that may be shared with third parties to enable certain features.
				The services that have access to such metadata are listed below.
			`
		},
		section2: {
			header: "Third party services",
			text: "In order to provide our services, we use certain third party services. The services with which we share data are listed below."
		},
		section2a: {
			header: "Simple Analytics",
			text: `
				On our websites and web apps, we use <a href="https://simpleanalytics.com" target="_blank" rel="noopener noreferrer">Simple Analytics</a>.
				When you visit one of our sites, the country you are in, the pages you visit, your device, and your browser, as well as other information, is stored by Simple Analytics.
				We use this data to better understand how and by whom our apps are used.
				<br>For more information, please refer to the <a href="https://simpleanalytics.com/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy of Simple Analytics</a>.
			`
		},
		section2b: {
			header: "Sentry",
			text: `
				We use <a href="https://sentry.io" target="_blank" rel="noopener noreferrer">Sentry</a> to monitor errors and crashes and help us diagnose and fix problems.
				When an error occurs, technical information about the error and its context, such as the app version and operating system, may be sent to and stored by Sentry.
				The information included depends on the error report.
				<br>For more information, please refer to <a href="https://sentry.io/privacy/" target="_blank" rel="noopener noreferrer">Sentry's Privacy Policy</a>.
			`
		},
		section2c: {
			header: "Stripe",
			text: `
				We use <a href="https://stripe.com" target="_blank" rel="noopener noreferrer">Stripe</a> for processing payments.
				If you upgrade to Plus or Pro or when you make purchases in our apps, we share your email with Stripe in order to connect your payment information with your account.
				Your payment information will be stored directly by Stripe, which means we do not have access to it.
				For more information, please refer to the <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy of Stripe</a>.
			`
		},
		section2d: {
			header: "Sign in with Google",
			text: `
				You can sign in to dav with your <a href="https://google.com" target="_blank" rel="noopener noreferrer">Google</a> account.
				For this, a script of Google is loaded on our login page and you sign in at Google.
				Google then sends us the id of your Google account, your email address, whether Google has verified it, your name, and the address of your profile picture.
				We store the id and the email address to recognize your account at the next sign in.
				If we create a new account for you, we use your first name and copy your profile picture from Google to our servers as the profile image of your account. You can change it at any time.
				Google learns that you sign in to dav. Signing in with Google is optional, you can also sign up with your email address and a password.
				<br>For more information, please refer to the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy of Google</a>.
			`
		},
		section2e: {
			header: "Sign in with Apple",
			text: `
				You can sign in to dav with your <a href="https://www.apple.com" target="_blank" rel="noopener noreferrer">Apple</a> account.
				For this, a script of Apple is loaded on our login page and you sign in at Apple.
				Apple then sends us the id of your Apple account and your email address. If you hide your email address, we receive an address of Apple that forwards our emails to you.
				At the first sign in, Apple also sends us your name, if you share it.
				We store the id and the email address to recognize your account at the next sign in, and use your first name for your new account.
				Apple learns that you sign in to dav. Signing in with Apple is optional, you can also sign up with your email address and a password.
				<br>For more information, please refer to the <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">Privacy Policy of Apple</a>.
			`
		},
		endText1: `These rules apply to all our apps and websites, including web apps and our blog. If you have any questions you can always contact us at <a href="mailto:support@dav-apps.tech" >support@dav-apps.tech</a>.`,
		endText2:
			"We reserve the right to update this privacy policy in the future.",
		endText3: "Last update: December 6, 2026"
	},
	storylinePage: {
		title: "Storyline",
		description: "All your news in one place",
		heroTitle: "Your news. From all sources, in one feed.",
		heroLead:
			"Storyline is the one place to get all your news – from the publishers you follow, in one personal feed.",
		openWebApp: "Open Storyline as a web app",
		getOnGooglePlay: "",
		featuresOverline: "Features",
		featuresTitle: "Everything you need to stay informed",
		feedTitle: "One feed for everything",
		feedText:
			"Read news from a multitude of sources, all in one streamlined feed instead of many websites.",
		followTitle: "Follow your favourite sites",
		followText:
			"Follow the publishers you care about and tailor your feed to your interests.",
		discoverTitle: "Discover new content",
		discoverText:
			"Find publishers in the spotlight and the latest news when you want to look beyond your feed.",
		notificationsTitle: "Notifications",
		notificationsText:
			"Turn on notifications for a publisher and never miss a new article from them.",
		bookmarksTitle: "Bookmarks",
		bookmarksText:
			"Save articles for later and read them whenever you have time.",
		syncTitle: "Synced on every device",
		syncText:
			"Log in with your dav Account to sync your feed and preferences across all your devices.",
		galleryTitle: "A look inside",
		galleryLead:
			"From your feed to your favourite sites – this is what Storyline looks like.",
		galleryPrevious: "Previous screenshot",
		galleryNext: "Next screenshot",
		screenshotAlts: [
			"Create your news feed",
			"Discover new content",
			"Follow your favourite sites"
		],
		ctaTitle: "Start reading now",
		ctaText: "Open Storyline in your browser and install it on your device."
	},
	universalsoundboardPage: {
		title: "UniversalSoundboard",
		description: "Your own soundboard for Windows",
		heroTitle: "Your sounds. Your soundboard.",
		heroLead:
			"Create your own soundboard with UniversalSoundboard – add your sounds and your music and play them with one click.",
		openWebApp: "",
		getOnGooglePlay: "",
		featuresOverline: "Features",
		featuresTitle: "Everything you need for your sounds",
		soundsTitle: "Sounds and music",
		soundsText:
			"Add your own sounds or your whole music collection and play them with a single click.",
		categoriesTitle: "Categories",
		categoriesText:
			"Sort your sounds into categories to keep track of even a large collection.",
		favouritesTitle: "Favourites",
		favouritesText: "Mark your favourite sounds to always have them at hand.",
		hotkeysTitle: "Hotkeys",
		hotkeysText:
			"Assign hotkeys to your sounds and play them at the push of a button, even when the app is in the background.",
		outputTitle: "Output device",
		outputText:
			"Choose on which device your sounds are played, for example your headphones or your speakers.",
		syncTitle: "Synced on every device",
		syncText:
			"Log in with your dav Account to use the same soundboard on all your devices.",
		galleryTitle: "A look inside",
		galleryLead:
			"From all your sounds to your own categories – this is what UniversalSoundboard looks like.",
		galleryPrevious: "Previous screenshot",
		galleryNext: "Next screenshot",
		screenshotAlts: [
			"All your sounds at a glance",
			"A category with its sounds",
			"UniversalSoundboard in dark mode",
			"Log in with your dav Account"
		],
		ctaTitle: "Create your own soundboard now",
		ctaText: "Get UniversalSoundboard for free from the Microsoft Store."
	},
	calendoPage: {
		title: "Calendo",
		description: "Your app for appointments, todos and reminders",
		heroTitle: "Your appointments and todos. All in one place.",
		heroLead:
			"Calendo is your all-in-one app for appointments, todos and timely reminders – clear, simple and on every device.",
		openWebApp: "Open Calendo as a web app",
		getOnGooglePlay: "Get Calendo on Google Play",
		featuresOverline: "Features",
		featuresTitle: "Everything you need to stay organized",
		createTitle: "Appointments & todos",
		createText:
			"Create appointments and todos in seconds and manage all your plans in one place.",
		overviewTitle: "Your day at a glance",
		overviewText:
			"See all upcoming appointments and open todos in a simple, streamlined overview.",
		calendarTitle: "Calendar view",
		calendarText:
			"Your appointments and todos in a clear calendar, so you always know what's next.",
		labelsTitle: "Sort with labels",
		labelsText:
			"Group your todos with your own labels – for home, work, errands or anything else.",
		remindersTitle: "Reminders",
		remindersText:
			"Push notifications remind you of important appointments and tasks right on time.",
		syncTitle: "Synced on every device",
		syncText:
			"Log in with your dav Account to sync your appointments and todos across all your devices.",
		galleryTitle: "A look inside",
		galleryLead:
			"From your day to your todo list – this is what Calendo looks like.",
		galleryPrevious: "Previous screenshot",
		galleryNext: "Next screenshot",
		screenshotAlts: [
			"Your day at a glance",
			"Stay on top of your schedule",
			"Keep your tasks in check"
		],
		ctaTitle: "Get organized now",
		ctaText: "Open Calendo in your browser or install it on your device."
	},
	pocketlibPage: {
		title: "PocketLib",
		description: "A simple and modern ebook reader",
		heroTitle: "Your ebook reader. With a whole library on board.",
		heroLead:
			"PocketLib is a simple, modern ebook reader with a large selection of free literature – whenever and wherever you want.",
		openWebApp: "Open PocketLib as a web app",
		getOnGooglePlay: "Get PocketLib on Google Play",
		featuresOverline: "Features",
		featuresTitle: "Everything you need for reading",
		epubTitle: "Read any EPUB file",
		epubText:
			"Add your own EPUB files to your library. PocketLib saves your reading progress, so you continue right where you left off.",
		storeTitle: "A wide range of literature",
		storeText:
			"The PocketLib Store contains a large collection of public domain literature, carefully selected and produced. Log in to read these books for free.",
		syncTitle: "Read on any device",
		syncText:
			"Log in with your dav Account to save your library and reading progress in the cloud – on your phone, tablet and PC.",
		nightTitle: "…even at night",
		nightText:
			"A dark design for reading in the evening, so you can keep going after the lights go out.",
		discoverTitle: "Discover new books",
		discoverText:
			"Get recommendations of the day, browse categories and follow book series and authors in the store.",
		galleryTitle: "A look inside",
		galleryLead:
			"From your library to the store – this is what PocketLib looks like.",
		galleryPrevious: "Previous screenshot",
		galleryNext: "Next screenshot",
		screenshotAlts: [
			"Create your library",
			"Read wherever and whenever you want",
			"Reading at night",
			"Discover a large selection of books",
			"Save your library and read on any device"
		],
		ctaTitle: "Start reading now",
		ctaText: "Open PocketLib in your browser or install it on your device."
	},
	pocketlibTermsPage: {
		title: "Terms of Service for authors",
		intro: "The following conditions apply if you register as an author on PocketLib.",
		section1: {
			title: "Definitions",
			text1: `<a href="https://pocketlib.dav-apps.tech"  target="_blank" rel="noopener noreferrer">PocketLib</a> is an app for reading electronic books (ebooks).`,
			text2: `The <a href="https://pocketlib.dav-apps.tech/store"  target="_blank" rel="noopener noreferrer">PocketLib Store</a> is a digital platform for publishing and purchasing ebooks.`,
			text3: `
				<a href="/"  target="_blank" rel="noopener noreferrer">dav</a> is a digital platform where users can sign up. PocketLib is an app of dav,
				which means users can log in on PocketLib using dav. It is possible to purchase ebooks on the PocketLib Store using
				the payment information stored in the dav account of the user. Furthermore, a user can access all ebooks in the PocketLib Store
				if he is a subscriber of dav Pro.
			`,
			text4: `
				<strong>dav Pro</strong> is a subscription for users of dav, which is used to access all features and contents
				in PocketLib and all other dav apps for a monthly fee.
			`,
			text5: `The <span>library</span> is a page in PocketLib that lists all ebooks that are stored on the user's device and are available for reading.`,
			text6: `
				<a href="https://stripe.com"  target="_blank" rel="noopener noreferrer">Stripe</a> is a company for online payment systems. dav uses the services of Stripe
				for processing payments. Payments in the PocketLib Store are handled by dav.
			`
		},
		section2: {
			title: "Rights and responsibilities",
			text1: "If you are an author submitting ebooks for publication on PocketLib, you grant us the rights",
			list1: {
				item1: "to offer your uploaded ebooks to users for the specified price or via a subscription",
				item2: "to provide the user with a download of purchased ebooks without copy protection",
				item3: "to use the metadata and cover of your ebooks for promotional purposes",
				item4: "to reject ebooks submitted for publication without giving reasons or to remove already published ebooks from the PocketLib Store",
				item5: "to correct possible errors in the metadata of uploaded ebooks",
				item6: "to present and market your ebooks in the Pocketlib Store"
			},
			text2: "As an author you commit yourself",
			list2: {
				item1: "to submit only ebooks on PocketLib for publication",
				sublist: {
					item1: "of which you are the author",
					item2: "whose content does not violate any legal regulations and does not infringe the rights of third parties"
				},
				item2: "to specify only prices that comply with the specifications of any existing fixed book price system"
			},
			text3: "As an author you are able to remove your published ebooks from the PocketLib Store at any time."
		},
		section3: {
			title: "Publication and royalties",
			text1: "In PocketLib there are two ways for users to access published ebooks.",
			subtitle1: "Purchasing",
			text2: `
				As a user you can purchase ebooks in the PocketLib Store for the specified price. Users can add purchased ebooks
				to their library again and again and download them as files without copy protection.
			`,
			text3: "In the case of a purchase, 80 percent of the purchase price goes to the author, while the remaining 20 percent goes to us.",
			subtitle2: "Access via subscription",
			text4: `
				As a subscriber of dav Pro a user can access all ebooks in the PocketLib Store. The user has access to the content as long
				as he pays the monthly fee. Up to 80 percent of the monthly fee is divided equally among the authors
				from whom the user has ebooks in his library.
			`,
			text5: `
				The following is an example: A user pays 10 € per month for dav Pro and has two ebooks from two different authors
				in his library. Both authors earn 4 € per month from this user.<br>This is only a simplified scenario, since the amount
				that is divided among the authors depends on further factors that are not further described here.
			`,
			subtitle3: "Payout of the earnings",
			text6: `
				In order for the appropriate amount to be paid out to you as an author, it is necessary for you to register as a provider on dav.
				This process is handled through Stripe, where some information about you is collected.
			`,
			text7: "Your information as a provider is accessible in the settings of your account on dav. There you can also specify a bank account for the monthly payout."
		},
		endText1: `We reserve the right to update these terms in the future. If you have any questions you can always contact us at <a href="mailto:support@dav-apps.tech" >support@dav-apps.tech</a>.`,
		endText2: "Last update: December 3, 2020"
	},
	pricingPage: {
		title: "Our pricing"
	},
	loginPage: {
		title: "Log in to dav",
		passwordTitle: "Welcome back",
		signupTitle: "Sign up for dav",
		emailTextfieldLabel: "Email",
		emailTextfieldPlaceholder: "Your email address",
		passwordTextfieldLabel: "Password",
		passwordTextfieldPlaceholder: "Your password",
		continue: "Continue",
		changeEmail: "Change",
		login: "Log in",
		signup: "Sign up",
		loginAs: "Log in as {0}",
		otherAccount: "or with another account",
		or: "or",
		appLoginDoneTitle: "You're logged in",
		appLoginDoneDescription:
			"You can close this tab now and go back to the app.",
		openAppAgain: "Open the app again",
		profileImageOf: "Profile image of {0}",
		forgotPassword: "Forgot password?",
		codeTitle: "Enter your code",
		codeDescription:
			"We've sent a login code to your email address. It's valid for 10 minutes.",
		codeTextfieldLabel: "Code",
		codeTextfieldPlaceholder: "6-digit code",
		resendCode: "Send a new code",
		codeSent: "We've sent you a new code.",
		loginWithPassword: "Log in with your password instead",
		loginWithCode: "Log in with the code instead",
		errors: {
			loginFailed: "Login failed",
			identityLoginFailed:
				"The login with Google failed. Please try it again.",
			identityEmailNotVerified:
				"The email address of your Google account is not verified. Please verify it at Google first.",
			tooManyRequests:
				"Too many attempts. Please wait a minute and try again.",
			emailMissing: "Please enter your email",
			passwordMissing: "Please enter your password",
			codeMissing: "Please enter the code from the email",
			codeIncorrect: "The code is incorrect.",
			codeExpired:
				"The code has expired or was entered wrong too often. Please request a new code.",
			codeRecentlySent:
				"We've just sent you a code. Please wait a minute before requesting a new one.",
			unexpectedErrorShort: "Unexpected error ({0})",
			unexpectedErrorLong:
				"An unexpected error occured. Please try it again later."
		}
	},
	signupPage: {
		title: "Sign up for dav",
		firstNameTextfieldLabel: "Your first name",
		firstNameTextfieldPlaceholder: "How should we call you?",
		emailTextfieldLabel: "Email",
		emailTextfieldPlaceholder: "Your email address",
		passwordTextfieldLabel: "Password",
		passwordTextfieldPlaceholder: "Choose a password",
		passwordConfirmationTextfieldLabel: "Password confirmation",
		passwordConfirmationTextFieldPlaceholder: "Repeat your password",
		signup: "Sign up",
		login: "Log in",
		errors: {
			firstNameMissing: "Please enter your name",
			emailMissing: "Please enter your email",
			passwordMissing: "Please enter a password",
			passwordConfirmationNotMatching:
				"Your password doesn't match the password confirmation",
			firstNameTooShort: "The name is too short",
			passwordTooShort: "Your password is too short",
			firstNameTooLong: "The name is too long",
			passwordTooLong: "Your password is too long",
			emailInvalid: "Your email is invalid",
			emailTaken: "This email address is already in use",
			unexpectedErrorShort: "Unexpected error ({0})",
			unexpectedErrorLong:
				"An unexpected error occured. Please try it again later."
		}
	},
	forgotPasswordPage: {
		title: "Reset your password",
		description:
			"Enter the email address of your account and we will send you a link to reset your password.",
		emailTextfieldLabel: "Email",
		emailTextfieldPlaceholder: "Your email address",
		send: "Send",
		errors: {
			emailInvalid: "Please enter a valid email address",
			userNotFound: "There is no user with this email address",
			unexpectedErrorShort: "Unexpected error ({0})"
		}
	},
	passwordResetPage: {
		title: "Create a new password",
		passwordTextfieldLabel: "Password",
		passwordTextfieldPlaceholder: "Choose a new password",
		passwordConfirmationTextfieldLabel: "Password confirmation",
		passwordConfirmationTextfieldPlaceholder: "Repeat your new password",
		save: "Save",
		errors: {
			passwordMissing: "Please enter your new password",
			passwordTooShort: "Your password is too short",
			passwordTooLong: "Your password is too long",
			passwordConfirmationNotMatching:
				"Your password doesn't match the password confirmation"
		}
	},
	userPage: {
		overline: "Your account",
		sideNav: {
			general: "General",
			plans: "Plans"
		},
		general: {
			lead: "Your name, your email address and your password.",
			firstNameSettingHeader: "First name",
			passwordSettingHeader: "Change password",
			sessionTitle: "Log out",
			sessionText: "Log out of your dav Account on this device.",
			logout: "Log out",
			title: "General Settings",
			emailNotConfirmed: "Your email address is not confirmed.",
			sendConfirmationEmail: "Send confirmation email",
			profileImageAlt: "Your profile image",
			uploadProfileImage: "Upload profile image",
			firstNameTextfieldLabel: "Your first name",
			firstNameTextfieldPlaceholder: "How should we call you?",
			emailTextfieldLabel: "Email",
			emailTextfieldPlaceholder: "Your new email address",
			passwordTextfieldLabel: "New Password",
			passwordTextfieldPlaceholder: "Your new password",
			passwordConfirmationTextfieldLabel: "Password confirmation",
			passwordConfirmationTextfieldPlaceholder: "Repeat your new password",
			profileImageDialog: {
				header: "Crop your profile image"
			}
		},
		plans: {
			currentPlanLead: "Your subscription for all dav apps.",
			statusFree: "Free forever",
			statusActive: "Active, renews automatically",
			statusEnding: "Cancelled, ends with the current period",
			paymentMethodLead: "Used for your subscription payments.",
			noPaymentMethod:
				"You have not added a payment method yet. It is added when you choose a paid plan.",
			choosePlanTitle: "Change your plan",
			choosePlanLead: "Upgrade or downgrade at any time.",
			title: "Plans",
			currentPlan: "Current plan",
			upgrade: "Upgrade",
			downgrade: "Downgrade",
			changePlanSuccessMessage: "Your plan has been successfully changed",
			paymentMethodCardHeader: "Your payment method",
			cardExpires: "Expires",
			edit: "Edit",
			nextPayment: "Next payment",
			subscriptionEnd: "Subscription end",
			continueSubscription: "Continue subscription",
			cancelSubscription: "Cancel subscription",
			continueSubscriptionSuccessMessage:
				"Your subscription will be renewed after {0}",
			cancelSubscriptionSuccessMessage:
				"Your subscription will not be renewed after {0}",
			changePlanDialog: {
				upgradeProHeader: "Upgrade to Pro",
				upgradeProDescription:
					"Do you want to upgrade to dav Pro for 10 € per month?",
				downgradePlusHeader: "Downgrade to Plus",
				downgradePlusDescription:
					"Do you want to downgrade to dav Plus for 3 € per month?",
				downgradeFreeHeader: "Downgrade to Free",
				downgradeFreeDescription:
					"Your subscription will not be renewed. You can use all features of your plan until {0}."
			}
		},
		messages: {
			sendConfirmationEmailMessage:
				"Confirmation email was sent successfully",
			profileImageUpdateMessage:
				"Your profile image has been updated successfully. It may take some time to update across the site and all apps.",
			firstNameUpdateMessage: "Your name has been updated successfully",
			emailUpdateMessage:
				"You will receive an email to confirm your new email address",
			passwordUpdateMessage:
				"You will receive an email to confirm your new password"
		},
		errors: {
			unexpectedErrorShort: "Unexpected error ({0})",
			unexpectedErrorLong:
				"An unexpected error occured. Please try it again later.",
			profileImageFileTooLarge: "The image file is too large",
			firstNameTooShort: "The name is too short",
			firstNameTooLong: "The name is too long",
			emailInvalid: "Your new email is invalid",
			emailTaken: "This email address is already in use",
			passwordMissing: "Please enter a password",
			passwordConfirmationMissing: "Please enter your password again",
			passwordConfirmationNotMatching:
				"Your password doesn't match the password confirmation",
			passwordTooShort: "Your new password is too short",
			passwordTooLong: "Your new password is too long",
			emailAlreadyConfirmed: "Your email address is already confirmed"
		},
		save: "Save",
		continue: "Continue",
		cancel: "Cancel"
	},
	devPage: {
		title: "Developer Dashboard",
		statistics: "Statistics",
		overline: "For developers",
		lead: "Manage your apps and see how dav is being used.",
		appsCount: "Apps",
		publishedCount: "Published",
		appsTitle: "Your apps",
		published: "Published",
		notPublished: "Not published",
		manage: "Manage",
		platformWeb: "Web",
		platformWindows: "Windows",
		platformAndroid: "Android",
		noApps: "You don't have any apps yet."
	},
	appPage: {
		statistics: "Statistics",
		edit: "Edit",
		published: "Published",
		tables: "Tables",
		overline: "App",
		appId: "App ID {0}",
		publishTitle: "Publishing",
		publishedText: "The app is published and visible to users.",
		notPublishedText:
			"The app is not published yet. Publish it when it is ready.",
		statisticsText: "Users, active users and plans of this app.",
		showStatistics: "Show statistics",
		linksTitle: "Links",
		linksText: "Where users get the app. You can change the links with Edit.",
		open: "Open",
		notSet: "Not set",
		tablesCount: "{0} tables in the database of the app.",
		tableId: "ID {0}",
		editAppDialog: {
			header: "Edit app",
			nameTextfieldLabel: "Name",
			nameTextfieldPlaceholder: "The name of your app",
			descriptionTextfieldLabel: "Description",
			descriptionTextfieldPlaceholder: "The description of your app",
			webLinkTextfieldLabel: "Web App",
			webLinkTextfieldPlaceholder: "The link to your web app",
			googlePlayLinkTextfieldLabel: "Google Play",
			googlePlayLinkTextfieldPlaceholder:
				"Link to the Google Play Store entry",
			microsoftStoreLinkTextfieldLabel: "Microsoft Store",
			microsoftStoreLinkTextfieldPlaceholder:
				"Link to the Microsoft Store entry",
			errors: {
				nameTooShort: "The name is too short",
				descriptionTooShort: "The description is too short",
				nameTooLong: "The name is too long",
				descriptionTooLong: "The description is too long",
				linkInvalid: "The link is invalid",
				unexpectedError: "Unexpected error ({0})"
			}
		},
		publishAppDialog: {
			publishHeader: "Publish app",
			unpublishHeader: "Unpublish app",
			publishSubtext: "Are you sure you want to publish this app?",
			unpublishSubtext: "Are you sure you want to unpublish this app?",
			confirm: "Confirm"
		},
		save: "Save",
		cancel: "Cancel"
	},
	statisticsPage: {
		title: "General statistics",
		appTitle: "Statistics of {0}",
		numberOfUsers: "Number of users",
		plans: "Plans",
		confirmations: "Email confirmations",
		confirmed: "Confirmed",
		unconfirmed: "Unconfirmed",
		loginMethods: "Login methods",
		loginMethodsLead:
			"How users log in; users with a linked account count once, by the account linked first.",
		emailLogin: "Email only",
		googleLogin: "Google",
		appleLogin: "Apple",
		activeUsers: "Active users",
		daily: "Daily",
		weekly: "Weekly",
		monthly: "Monthly",
		yearly: "Yearly",
		month: "month",
		months: "months",
		overline: "Statistics",
		period: "Period",
		monthlyActiveUsers: "Monthly active users",
		payingUsers: "Paying users",
		shareOfUsers: "{0} of all users",
		confirmedOf: "{0} confirmed email addresses",
		inPeriod: "{0} in this period",
		numberOfUsersLead: "Users by plan, stacked; the top edge is the total.",
		activeUsersLead:
			"Users who were active in the last day, week, month or year.",
		noData: "No data is available for this period."
	},
	navbarComponent: {
		pricing: "Pricing",
		devDashboard: "Developer Dashboard",
		account: "My account",
		accountMenu: "Account",
		login: "Log in",
		logout: "Log out",
		signup: "Sign up"
	},
	footerComponent: {
		contact: "Contact",
		privacy: "Privacy Policy"
	},
	misc: {
		expiredSessionDialog: {
			header: "Your session expired",
			description: "Please reload the page and try it again.",
			reload: "Reload page"
		},
		pricing: {
			free: {
				storage: "2 GB",
				amount: "0 €",
				tagline: "Everything you need to get started"
			},
			plus: {
				price: "3 € per month",
				storage: "15 GB",
				amount: "3 €",
				tagline: "More storage and extra features in the apps"
			},
			pro: {
				price: "10 € per month",
				storage: "50 GB",
				amount: "10 €",
				tagline: "Everything dav has to offer"
			},
			popular: "Popular",
			perMonth: "per month",
			forever: "forever",
			choose: "Choose plan",
			getStarted: "Get started",
			included: "included",
			notIncluded: "not included",
			onlineStorage: "Online storage",
			accessData: "Access your data on any device",
			noAds: "No ads",
			storyline: {
				articleSummariesFeature: "Smart Article Summaries",
				feedPersonalizationFeature: "Enhanced Feed-Personalization"
			},
			pocketlib: {
				freeShipping: "Free shipping"
			},
			universalsoundboard: {
				outputDeviceFeature: "Change the output device",
				hotkeyFeature: "Assign hotkeys to sounds"
			}
		},
		messages: {
			passwordResetMessage:
				"You will receive an email with instructions to reset your password",
			confirmUserMessage:
				"Your email address has been successfully confirmed",
			saveNewEmailMessage: "Your new email address has been saved",
			saveNewPasswordMessage: "You new password has been saved",
			resetNewEmailMessage:
				"Your email address has been reset. You can now log in again with your old email address.",
			errorMessage: "An unexpected error occured. Please try it again."
		}
	}
}

export var enUS = {
	...enDefaults,
	lang: "en-US"
}

export var enGB = {
	...enDefaults,
	lang: "en-GB"
}
//#endregion

//#region de
const deDefaults = {
	lang: "de",
	startPage: {
		title: "dav ist eine moderne Plattform für vernetzte Apps und Dienste",
		heroTitle: "Apps, die zusammen\u00ADarbeiten. Auf all deinen Geräten.",
		getStarted: "Jetzt loslegen",
		discoverApps: "Apps entdecken",
		appsTitle: "Unsere Apps",
		appsLead:
			"Jede App steht für sich – mit deinem dav-Konto werden sie zu einem System.",
		storylineDescription:
			"Alle deine Nachrichten an einem Ort – aus vielen Quellen, in einem persönlichen Feed.",
		pocketlibDescription:
			"Ein einfacher, moderner Ebook-Reader mit großer Auswahl an freier Literatur.",
		universalSoundboardDescription:
			"Dein eigenes Soundboard: Sounds und Musik in Kategorien sortieren und Favoriten speichern.",
		calendoDescription:
			"Termine, Todos und rechtzeitige Erinnerungen – alles in einer übersichtlichen App.",
		accountOverline: "Das dav-Konto",
		accountTitle: "Ein Konto. Alle Apps. Jedes Gerät.",
		accountLead:
			"Melde dich einmal an und deine Bibliothek, dein Feed, deine Sounds und deine Termine sind überall dort, wo du bist.",
		startNow: "Jetzt starten",
		syncTitle: "Nahtlos synchron",
		syncText:
			"Lesefortschritt, Feed und Todos sind auf Handy, Tablet und PC immer auf dem gleichen Stand.",
		cloudTitle: "Sicher in der Cloud",
		cloudText:
			"Deine Daten werden gesichert – ein neues Gerät ist in Minuten startklar.",
		loginTitle: "Ein Login für alles",
		loginText:
			"Kein Passwort-Chaos: dein dav-Konto öffnet jede App der Plattform.",
		plansTitle: "Mehr mit Plus & Pro",
		plansText:
			"Mit dav Pro alle Bücher im PocketLib Store und alle Funktionen.",
		comparePlans: "Abos vergleichen",
		learnMore: "Mehr erfahren",
		ctaTitle: "Bereit loszulegen?",
		ctaText: "Erstelle dein kostenloses dav-Konto und nutze alle Apps sofort."
	},
	userStartPage: {
		title: "Deine Apps",
		welcomeTitle: "Hi {0}!",
		welcomeMessage:
			"Im Moment benutzt du keine App. Melde dich in einer der dav-Apps mit deinem dav-Konto an, dann erscheint sie hier.",
		lead: "Alle Apps, die du mit deinem dav-Konto nutzt – auf jedem Gerät.",
		plan: "Abo",
		storage: "Speicher",
		storageUsed: "{0} von {1} belegt",
		managePlan: "Abo verwalten",
		openApp: "Öffnen",
		tryApp: "Ausprobieren",
		moreAppsTitle: "Weitere Apps",
		moreAppsLead: "Dein dav-Konto funktioniert auch hier – einfach anmelden."
	},
	contactPage: {
		title: "Kontakt",
		germany: "Deutschland"
	},
	privacyPage: {
		title: "Datenschutzerklärung",
		intro: "Der Schutz deiner Privatsphäre ist uns sehr wichtig. Aus diesem Grund erheben wir so wenig Daten wie möglich. Diese Seite dient dazu, dich darüber zu informieren, welche Informationen wir sammeln und wie wir diese Informationen verwenden.",
		section1: {
			header: "Von dir angegebene Informationen",
			text1: `
				In unseren Apps bist du in der Lage, bestimmte Daten und Dateien einzufügen.
				Wenn du dich in unseren Apps anmeldest, werden die Daten und Dateien, die du hinzugefügt hast, automatisch auf unsere Server hochgeladen.
				Deine App-Daten werden sicher auf unseren Servern gespeichert und nicht an Dritte weitergegeben.
			`,
			text2: `
				Wenn du dich registrierst, wird du aufgefordert, bestimmte Informationen über dich anzugeben, wie z.B. deine Email-Adresse.
				Wir fragen nur nach den Daten, die notwendig sind, um unsere Dienste zur Verfügung zu stellen.
				Metadaten wie diese sind die einzigen Informationen, die eventuell mit Dritten geteilt werden, um bestimmte Funktionen zu ermöglichen.
				Die Dienste, die auf solche Metadaten Zugriff haben, sind unten aufgeführt.
			`
		},
		section2: {
			header: "Dienste von Dritten",
			text: "Um unsere Dienste anbieten zu können, nutzen wir bestimmte Dienste von Dritten. Die Dienste, mit denen wir Daten teilen, sind im Folgenden aufgelistet."
		},
		section2a: {
			header: "Simple Analytics",
			text: `
				Auf unseren Webseiten und Web-Apps nutzen wir <a href="https://simpleanalytics.com" target="_blank" rel="noopener noreferrer">Simple Analytics</a>.
				Wenn du eine unserer Seiten besuchst, werden u.a. das Land, in dem du dich befindest, die besuchten Seiten, dein Gerät und dein Browser durch Simple Analytics gespeichert.
				Wir nutzen diese Daten, um besser zu verstehen, wie und von wem unsere Apps genutzt werden.
				<br>Für weitere Informationen verweisen wir auf die <a href="https://simpleanalytics.com/privacy-policy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Simple Analytics</a>.
			`
		},
		section2b: {
			header: "Sentry",
			text: `
				Wir verwenden <a href="https://sentry.io" target="_blank" rel="noopener noreferrer">Sentry</a>, um Fehler und Abstürze zu überwachen und Probleme zu diagnostizieren und zu beheben.
				Wenn ein Fehler auftritt, können technische Informationen zum Fehler und seinem Kontext, wie die App-Version und das Betriebssystem, an Sentry übermittelt und dort gespeichert werden.
				Welche Informationen enthalten sind, hängt vom jeweiligen Fehlerbericht ab.
				<br>Weitere Informationen findest du in Sentrys <a href="https://sentry.io/privacy/" target="_blank" rel="noopener noreferrer">Datenschutzerklärung</a>.
			`
		},
		section2c: {
			header: "Stripe",
			text: `
				Wir nutzen <a href="https://stripe.com" target="_blank" rel="noopener noreferrer">Stripe</a> zum Bearbeiten von Zahlungen. 
				Wenn du dein Abo auf Plus oder Pro hochstufst oder Käufe innerhalb unserer Apps tätigst, teilen wir deine Email-Adresse mit Stripe, um deine Zahlungsinformationen mit deinem Account zu verknüpfen.
				Deine Zahlungsinformationen werden direkt durch Stripe gespeichert, was bedeutet, dass wir keinen Zugriff darauf haben.
				<br>Für weitere Informationen verweisen wir auf die <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Stripe</a>.
			`
		},
		section2d: {
			header: "Anmelden mit Google",
			text: `
				Du kannst dich mit deinem <a href="https://google.com" target="_blank" rel="noopener noreferrer">Google</a>-Konto bei dav anmelden.
				Dafür wird auf unserer Anmeldeseite ein Skript von Google geladen und du meldest dich bei Google an.
				Google übermittelt uns dann die ID deines Google-Kontos, deine Email-Adresse, ob Google sie bestätigt hat, deinen Namen und die Adresse deines Profilbilds.
				Wir speichern die ID und die Email-Adresse, um dein Konto bei der nächsten Anmeldung wiederzuerkennen.
				Wenn wir für dich ein neues Konto anlegen, verwenden wir deinen Vornamen und kopieren dein Profilbild von Google als Profilbild deines Kontos auf unsere Server. Du kannst es jederzeit ändern.
				Google erfährt dabei, dass du dich bei dav anmeldest. Die Anmeldung mit Google ist freiwillig, du kannst dich auch mit deiner Email-Adresse und einem Passwort registrieren.
				<br>Für weitere Informationen verweisen wir auf die <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a>.
			`
		},
		section2e: {
			header: "Anmelden mit Apple",
			text: `
				Du kannst dich mit deinem <a href="https://www.apple.com/de/" target="_blank" rel="noopener noreferrer">Apple</a>-Konto bei dav anmelden.
				Dafür wird auf unserer Anmeldeseite ein Skript von Apple geladen und du meldest dich bei Apple an.
				Apple übermittelt uns dann die ID deines Apple-Kontos und deine Email-Adresse. Wenn du deine Email-Adresse verbirgst, erhalten wir eine Adresse von Apple, die unsere Emails an dich weiterleitet.
				Bei der ersten Anmeldung übermittelt uns Apple außerdem deinen Namen, sofern du ihn freigibst.
				Wir speichern die ID und die Email-Adresse, um dein Konto bei der nächsten Anmeldung wiederzuerkennen, und verwenden deinen Vornamen für dein neues Konto.
				Apple erfährt dabei, dass du dich bei dav anmeldest. Die Anmeldung mit Apple ist freiwillig, du kannst dich auch mit deiner Email-Adresse und einem Passwort registrieren.
				<br>Für weitere Informationen verweisen wir auf die <a href="https://www.apple.com/de/legal/privacy/" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Apple</a>.
			`
		},
		endText1: `Diese Regeln gelten für all unsere Apps und Webseiten, einschließlich Web-Apps und unseren Blog. Bei Fragen kannst du uns jederzeit über <a href="mailto:support@dav-apps.tech" >support@dav-apps.tech</a> kontaktieren.`,
		endText2:
			"Wir behalten uns das Recht vor, diese Datenschutzerklärung in Zukunft zu aktualisieren.",
		endText3: "Letzte Aktualisierung: 6. Dezember 2026"
	},
	storylinePage: {
		title: "Storyline",
		description: "Alle deine Nachrichten an einem Ort",
		heroTitle: "Deine Nachrichten. Aus allen Quellen, in einem Feed.",
		heroLead:
			"Storyline ist der eine Ort für all deine Nachrichten – von den Seiten, denen du folgst, in einem persönlichen Feed.",
		openWebApp: "Storyline als Web-App öffnen",
		getOnGooglePlay: "",
		featuresOverline: "Funktionen",
		featuresTitle: "Alles, was du brauchst, um informiert zu bleiben",
		feedTitle: "Ein Feed für alles",
		feedText:
			"Lies Nachrichten aus vielen verschiedenen Quellen in einem übersichtlichen Feed statt auf vielen Websites.",
		followTitle: "Folge deinen Lieblingsseiten",
		followText:
			"Folge den Seiten, die dich interessieren, und passe deinen Feed an deine Interessen an.",
		discoverTitle: "Neues entdecken",
		discoverText:
			"Finde Seiten im Rampenlicht und die neuesten Nachrichten, wenn du über deinen Feed hinausschauen willst.",
		notificationsTitle: "Benachrichtigungen",
		notificationsText:
			"Aktiviere Benachrichtigungen für eine Seite und verpasse keinen neuen Artikel mehr.",
		bookmarksTitle: "Lesezeichen",
		bookmarksText:
			"Speichere Artikel für später und lies sie, wann immer du Zeit hast.",
		syncTitle: "Auf allen Geräten synchron",
		syncText:
			"Melde dich mit deinem dav-Konto an, um deinen Feed und deine Einstellungen auf all deinen Geräten zu synchronisieren.",
		galleryTitle: "Ein Blick hinein",
		galleryLead:
			"Von deinem Feed bis zu deinen Lieblingsseiten – so sieht Storyline aus.",
		galleryPrevious: "Vorheriger Screenshot",
		galleryNext: "Nächster Screenshot",
		screenshotAlts: [
			"Erstelle deinen Nachrichten-Feed",
			"Entdecke neue Inhalte",
			"Folge deinen Lieblingsseiten"
		],
		ctaTitle: "Jetzt loslesen",
		ctaText: "Öffne Storyline im Browser und installiere es auf deinem Gerät."
	},
	universalsoundboardPage: {
		title: "UniversalSoundboard",
		description: "Dein eigenes Soundboard für Windows",
		heroTitle: "Deine Sounds. Dein Soundboard.",
		heroLead:
			"Erstelle dein eigenes Soundboard mit UniversalSoundboard – füge deine Sounds und deine Musik hinzu und spiele sie mit einem Klick ab.",
		openWebApp: "",
		getOnGooglePlay: "",
		featuresOverline: "Funktionen",
		featuresTitle: "Alles, was du für deine Sounds brauchst",
		soundsTitle: "Sounds und Musik",
		soundsText:
			"Füge deine eigenen Sounds oder deine ganze Musiksammlung hinzu und spiele sie mit einem Klick ab.",
		categoriesTitle: "Kategorien",
		categoriesText:
			"Sortiere deine Sounds in Kategorien, um auch bei einer großen Sammlung den Überblick zu behalten.",
		favouritesTitle: "Favoriten",
		favouritesText:
			"Markiere deine Lieblingssounds, damit du sie immer griffbereit hast.",
		hotkeysTitle: "Hotkeys",
		hotkeysText:
			"Weise deinen Sounds Hotkeys zu und spiele sie auf Knopfdruck ab, auch wenn die App im Hintergrund ist.",
		outputTitle: "Ausgabegerät",
		outputText:
			"Wähle, auf welchem Gerät deine Sounds abgespielt werden, zum Beispiel über deine Kopfhörer oder deine Lautsprecher.",
		syncTitle: "Auf allen Geräten synchron",
		syncText:
			"Melde dich mit deinem dav-Konto an, um dasselbe Soundboard auf all deinen Geräten zu nutzen.",
		galleryTitle: "Ein Blick hinein",
		galleryLead:
			"Von allen Sounds bis zu deinen eigenen Kategorien – so sieht UniversalSoundboard aus.",
		galleryPrevious: "Vorheriger Screenshot",
		galleryNext: "Nächster Screenshot",
		screenshotAlts: [
			"Alle deine Sounds auf einen Blick",
			"Eine Kategorie mit ihren Sounds",
			"UniversalSoundboard im dunklen Design",
			"Mit dem dav-Konto anmelden"
		],
		ctaTitle: "Jetzt dein Soundboard erstellen",
		ctaText: "Hol dir UniversalSoundboard kostenlos im Microsoft Store."
	},
	calendoPage: {
		title: "Calendo",
		description: "Deine App für Termine, Todos und Erinnerungen",
		heroTitle: "Deine Termine und Todos. Alles an einem Ort.",
		heroLead:
			"Calendo ist deine All-in-One-App für Termine, Todos und rechtzeitige Erinnerungen – übersichtlich, einfach und auf jedem Gerät.",
		openWebApp: "Calendo als Web-App öffnen",
		getOnGooglePlay: "Calendo bei Google Play herunterladen",
		featuresOverline: "Funktionen",
		featuresTitle: "Alles, was du für deine Planung brauchst",
		createTitle: "Termine & Todos",
		createText:
			"Erstelle Termine und Todos in Sekunden und verwalte alle deine Pläne an einem Ort.",
		overviewTitle: "Dein Tag auf einen Blick",
		overviewText:
			"Sieh alle anstehenden Termine und offenen Todos in einer einfachen, übersichtlichen Ansicht.",
		calendarTitle: "Kalenderansicht",
		calendarText:
			"Deine Termine und Todos in einem übersichtlichen Kalender, damit du immer weißt, was als Nächstes ansteht.",
		labelsTitle: "Sortieren mit Labels",
		labelsText:
			"Gruppiere deine Todos mit eigenen Labels – für Zuhause, Arbeit, Erledigungen oder alles andere.",
		remindersTitle: "Erinnerungen",
		remindersText:
			"Push-Benachrichtigungen erinnern dich rechtzeitig an wichtige Termine und Aufgaben.",
		syncTitle: "Auf allen Geräten synchron",
		syncText:
			"Melde dich mit deinem dav-Konto an, um deine Termine und Todos auf all deinen Geräten zu synchronisieren.",
		galleryTitle: "Ein Blick hinein",
		galleryLead: "Von deinem Tag bis zur Todo-Liste – so sieht Calendo aus.",
		galleryPrevious: "Vorheriger Screenshot",
		galleryNext: "Nächster Screenshot",
		screenshotAlts: [
			"Dein Tag auf einen Blick",
			"Behalte deine Termine im Griff",
			"Behalte deine Aufgaben im Blick"
		],
		ctaTitle: "Jetzt loslegen",
		ctaText: "Öffne Calendo im Browser oder installiere es auf deinem Gerät."
	},
	pocketlibPage: {
		title: "PocketLib",
		description: "Ein einfacher und moderner Ebook-Reader",
		heroTitle: "Dein Ebook-Reader. Mit einer ganzen Bibliothek an Bord.",
		heroLead:
			"PocketLib ist ein einfacher, moderner Ebook-Reader mit großer Auswahl an freier Literatur – wann und wo du willst.",
		openWebApp: "PocketLib als Web-App öffnen",
		getOnGooglePlay: "PocketLib bei Google Play herunterladen",
		featuresOverline: "Funktionen",
		featuresTitle: "Alles, was du zum Lesen brauchst",
		epubTitle: "Lies jede EPUB-Datei",
		epubText:
			"Füge deine eigenen EPUB-Dateien zu deiner Bibliothek hinzu. PocketLib merkt sich deinen Lesefortschritt, so liest du genau dort weiter, wo du aufgehört hast.",
		storeTitle: "Eine große Auswahl an Literatur",
		storeText:
			"Der PocketLib Store enthält eine große Sammlung gemeinfreier Literatur, sorgfältig ausgewählt und aufbereitet. Melde dich an und lies diese Bücher kostenlos.",
		syncTitle: "Auf jedem Gerät weiterlesen",
		syncText:
			"Melde dich mit deinem dav-Konto an, dann werden deine Bibliothek und dein Lesefortschritt in der Cloud gespeichert – auf Handy, Tablet und PC.",
		nightTitle: "…auch nachts",
		nightText:
			"Ein dunkles Design für das Lesen am Abend, damit du auch nach dem Lichtausmachen weiterlesen kannst.",
		discoverTitle: "Neue Bücher entdecken",
		discoverText:
			"Hol dir Empfehlungen des Tages, stöbere in Kategorien und folge Buchreihen und Autoren im Store.",
		galleryTitle: "Ein Blick hinein",
		galleryLead:
			"Von deiner Bibliothek bis zum Store – so sieht PocketLib aus.",
		galleryPrevious: "Vorheriger Screenshot",
		galleryNext: "Nächster Screenshot",
		screenshotAlts: [
			"Erstelle deine Bibliothek",
			"Lies, wo und wann du willst",
			"Lesen in der Nacht",
			"Entdecke eine große Auswahl an Büchern",
			"Speichere deine Bibliothek und lies auf jedem Gerät"
		],
		ctaTitle: "Jetzt mit dem Lesen beginnen",
		ctaText:
			"Öffne PocketLib im Browser oder installiere die App auf deinem Gerät."
	},
	pocketlibTermsPage: {
		title: "Allgemeine Geschäftsbedingungen für Autoren",
		intro: "Die folgenden Bestimmungen gelten, wenn Du Dich auf PocketLib als Autor registrierst.",
		section1: {
			title: "Begriffserklärungen",
			text1: `<a href="https://pocketlib.dav-apps.tech"  target="_blank" rel="noopener noreferrer">PocketLib</a> ist eine App zum Lesen von elektronischen Büchern (E-Books).`,
			text2: `Der <a href="https://pocketlib.dav-apps.tech/store"  target="_blank" rel="noopener noreferrer">PocketLib Store</a> ist eine digitale Plattform zur Veröffentlichung und zum Verkauf von E-Books.`,
			text3: `
				<a href="/"  target="_blank" rel="noopener noreferrer">dav</a> ist eine digitale Plattform, auf der sich Nutzer registrieren können.
				PocketLib ist eine App von dav, was bedeutet, dass man sich in PocketLib mit dav anmelden kann. Mit den in dav hinterlegten
				Zahlungsinformationen ist es möglich, E-Books im PocketLib Store zu erwerben. Zusätzlich dazu kann man im PocketLib Store
				auf alle E-Books zugreifen, wenn man Abonnent von dav Pro ist.
			`,
			text4: `
				<strong>dav Pro</strong> ist ein Abonnement für Nutzer von dav, mit dem man für einen monatlichen Betrag auf alle Funktionen
				und veröffentlichten Inhalte in PocketLib und alle anderen Apps von dav zugreifen kann.
			`,
			text5: `
				Die <strong>Bibliothek</strong> bezeichnet eine Seite in PocketLib, auf der alle E-Books aufgelistet sind,
				die auf dem Gerät des Nutzers gespeichert sind und zum Lesen zur Verfügung stehen.
			`,
			text6: `
				<a href="https://stripe.com"  target="_blank" rel="noopener noreferrer">Stripe</a> ist ein Unternehmen für Online-Bezahlsysteme.
				dav nutzt die Dienste von Stripe für die Abwicklung von Zahlungen. Zahlungen im PocketLib Store werden über dav abgewickelt.

			`
		},
		section2: {
			title: "Rechte und Verpflichtungen",
			text1: "Wenn Du als Autor E-Books auf PocketLib zur Veröffentlichung einreichst, räumst Du uns die Rechte ein,",
			list1: {
				item1: "Deine hochgeladenen E-Books Nutzern für den angegebenen Preis oder über ein Abo anzubieten",
				item2: "dem Nutzer die erworbenen E-Books ohne Kopierschutz als Download zur Verfügung zu stellen",
				item3: "die Metadaten und die Cover Deiner E-Books für Werbezwecke zu nutzen",
				item4: "ohne Angabe von Gründen die zur Veröffentlichung eingereichten E-Books abzulehnen oder bereits veröffentlichte E-Books aus dem PocketLib Store zu entfernen",
				item5: "eventuelle Fehler in den Metadaten der hochgeladenen E-Books zu korrigieren",
				item6: "Deine E-Books im PocketLib Store zu präsentieren und zu vermarkten"
			},
			text2: "Als Autor verpflichtest Du Dich dazu,",
			list2: {
				item1: "nur E-Books auf PocketLib zur Veröffentlichung einzureichen,",
				sublist: {
					item1: "deren Urheber Du selbst bist",
					item2: "deren Inhalte nicht gegen gesetzlichen Bestimmungen verstoßen und keine Rechte Dritter verletzen"
				},
				item2: "mit den von Dir angegebenen Preisen die Vorgaben einer etwaig bestehenden Buchpreisbindung einzuhalten"
			},
			text3: "Als Autor bist Du in der Lage, Deine veröffentlichten E-Books jederzeit aus dem PocketLib Store zu entfernen."
		},
		section3: {
			title: "Veröffentlichung und Honorare",
			text1: "In PocketLib gibt es zwei Arten, um als Nutzer auf veröffentlichte E-Books zuzugreifen.",
			subtitle1: "Käuflicher Erwerb",
			text2: `
				Als Nutzer kann man E-Books im PocketLib Store für den angegebenen Preis erwerben.
				Nutzer können erworbene E-Books immer wieder zu ihrer Bibliothek hinzufügen und ohne Kopierschutz als Datei herunterladen.
			`,
			text3: "Beim käuflichen Erwerb gehen 80 Prozent des Kaufpreises an den Autor, während die restlichen 20 Prozent an uns gehen.",
			subtitle2: "Zugriff über Abonnement",
			text4: `
				Als Abonnent von dav Pro kann man auf alle E-Books im PocketLib Store zugreifen. Dabei hat der Nutzer Zugriff auf die Inhalte,
				solange er den monatlichen Betrag zahlt. Bis zu 80 Prozent des monatlichen Betrages werden gleichmäßig auf die Autoren, von denen
				der Nutzer E-Books in seiner Bibliothek hat, aufgeteilt.
			`,
			text5: `
				Im Folgenden ein Beispiel: Ein Nutzer bezahlt 10 € pro Monat für dav Pro
				und hat zwei E-Books von zwei unterschiedlichen Autoren in seiner Bibliothek.
				Beide Autoren verdienen damit 4 € im Monat an diesem Nutzer.<br>Dies ist nur ein
				vereinfachtes Szenario, da der Betrag, der an die Autoren verteilt wird, von
				weiteren Faktoren abhängt, die an dieser Stelle nicht weiter erläutert werden.
			`,
			subtitle3: "Auszahlung der Einnahmen",
			text6: `
				Damit der entsprechende Betrag an Dich als Autor ausgezahlt werden kann, ist es notwendig, dass Du Dich
				bei dav als Anbieter registrierst. Dieser Prozess läuft über Stripe, wobei einige Informationen von Stripe
				über Dich gesammelt werden.
			`,
			text7: "Deine Informationen als Anbieter sind in den Einstellungen deines Kontos auf dav einsehbar. Dort kannst Du auch ein Bankkonto für die monatliche Auszahlung angeben."
		},
		endText1: `Wir behalten uns das Recht vor, diese Bestimmungen in Zukunft zu aktualisieren. Bei Fragen kannst Du uns jederzeit über <a href="mailto:support@dav-apps.tech" >support@dav-apps.tech</a> kontaktieren.`,
		endText2: "Letzte Aktualisierung: 3. Dezember 2020"
	},
	pricingPage: {
		title: "Unsere Abos"
	},
	loginPage: {
		title: "Bei dav anmelden",
		passwordTitle: "Willkommen zurück",
		signupTitle: "Für dav registrieren",
		emailTextfieldLabel: "Email",
		emailTextfieldPlaceholder: "Deine Email-Adresse",
		passwordTextfieldLabel: "Passwort",
		passwordTextfieldPlaceholder: "Dein Passwort",
		continue: "Weiter",
		changeEmail: "Ändern",
		login: "Anmelden",
		signup: "Registrieren",
		loginAs: "Als {0} anmelden",
		otherAccount: "oder mit einem anderen Konto",
		or: "oder",
		appLoginDoneTitle: "Du bist angemeldet",
		appLoginDoneDescription:
			"Du kannst diesen Tab jetzt schließen und zur App zurückkehren.",
		openAppAgain: "App erneut öffnen",
		profileImageOf: "Profilbild von {0}",
		forgotPassword: "Passwort vergessen?",
		codeTitle: "Gib deinen Code ein",
		codeDescription:
			"Wir haben dir einen Anmeldecode an deine Email-Adresse geschickt. Er ist 10 Minuten gültig.",
		codeTextfieldLabel: "Code",
		codeTextfieldPlaceholder: "6-stelliger Code",
		resendCode: "Neuen Code senden",
		codeSent: "Wir haben dir einen neuen Code geschickt.",
		loginWithPassword: "Stattdessen mit Passwort anmelden",
		loginWithCode: "Stattdessen mit Code anmelden",
		errors: {
			loginFailed: "Anmeldung fehlgeschlagen",
			identityLoginFailed:
				"Die Anmeldung mit Google ist fehlgeschlagen. Bitte versuche es nochmal.",
			identityEmailNotVerified:
				"Die Email-Adresse deines Google-Kontos ist nicht bestätigt. Bitte bestätige sie zuerst bei Google.",
			tooManyRequests:
				"Zu viele Versuche. Bitte warte eine Minute und versuche es dann erneut.",
			emailMissing: "Bitte gib deine Email-Adresse ein",
			passwordMissing: "Bitte gib dein Passwort ein",
			codeMissing: "Bitte gib den Code aus der Email ein",
			codeIncorrect: "Der Code ist falsch.",
			codeExpired:
				"Der Code ist abgelaufen oder wurde zu oft falsch eingegeben. Bitte fordere einen neuen Code an.",
			codeRecentlySent:
				"Wir haben dir gerade einen Code geschickt. Bitte warte eine Minute, bevor du einen neuen anforderst.",
			unexpectedErrorShort: "Unerwarteter Fehler ({0})",
			unexpectedErrorLong:
				"Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es später nochmal."
		}
	},
	signupPage: {
		title: "Für dav registrieren",
		firstNameTextfieldLabel: "Dein Vorname",
		firstNameTextfieldPlaceholder: "Wie sollen wir dich nennen?",
		emailTextfieldLabel: "Email",
		emailTextfieldPlaceholder: "Deine Email-Adresse",
		passwordTextfieldLabel: "Passwort",
		passwordTextfieldPlaceholder: "Wähle ein Passwort",
		passwordConfirmationTextfieldLabel: "Passwortbestätigung",
		passwordConfirmationTextFieldPlaceholder: "Wiederhole dein Passwort",
		signup: "Registrieren",
		login: "Anmelden",
		errors: {
			firstNameMissing: "Bitte gib deinen Namen ein",
			emailMissing: "Bitte gib deine Email-Adresse ein",
			passwordMissing: "Bitte gib ein Passwort ein",
			passwordConfirmationNotMatching:
				"Dein Passwort stimmt nicht mit der Passwortbestätigung überein",
			firstNameTooShort: "Der Name ist zu kurz",
			passwordTooShort: "Dein Passwort ist zu kurz",
			firstNameTooLong: "Der Name ist zu lang",
			passwordTooLong: "Dein Passwort ist zu lang",
			emailInvalid: "Deine Email-Adresse ist ungültig",
			emailTaken: "Diese Email-Adresse wird bereits verwendet",
			unexpectedErrorShort: "Unerwarteter Fehler ({0})",
			unexpectedErrorLong:
				"Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es später nochmal."
		}
	},
	forgotPasswordPage: {
		title: "Passwort zurücksetzen",
		description:
			"Gib die Email-Adresse deines Accounts ein und wir senden dir einen Link, um dein Passwort zurückzusetzen.",
		emailTextfieldLabel: "Email",
		emailTextfieldPlaceholder: "Deine Email-Adresse",
		send: "Senden",
		errors: {
			emailInvalid: "Bitte gib eine gültige Email-Adresse ein",
			userNotFound: "Es gibt keinen Nutzer mit dieser Email-Adresse",
			unexpectedErrorShort: "Unerwarteter Fehler ({0})"
		}
	},
	passwordResetPage: {
		title: "Neues Passwort erstellen",
		passwordTextfieldLabel: "Passwort",
		passwordTextfieldPlaceholder: "Wähle ein neues Passwort",
		passwordConfirmationTextfieldLabel: "Passwortbestätigung",
		passwordConfirmationTextfieldPlaceholder:
			"Wiederhole dein neues Passwort",
		save: "Speichern",
		errors: {
			passwordMissing: "Bitte gib dein neues Passwort ein",
			passwordTooShort: "Dein Passwort ist zu kurz",
			passwordTooLong: "Dein Passwort ist zu lang",
			passwordConfirmationNotMatching:
				"Dein Passwort stimmt nicht mit der Passwortbestätigung überein"
		}
	},
	userPage: {
		overline: "Dein Konto",
		sideNav: {
			general: "Allgemein",
			plans: "Abos"
		},
		general: {
			lead: "Dein Name, deine Email-Adresse und dein Passwort.",
			firstNameSettingHeader: "Vorname",
			passwordSettingHeader: "Passwort ändern",
			sessionTitle: "Abmelden",
			sessionText: "Melde dich auf diesem Gerät von deinem dav-Konto ab.",
			logout: "Abmelden",
			title: "Allgemeine Einstellungen",
			emailNotConfirmed: "Deine Email-Adresse ist nicht bestätigt.",
			sendConfirmationEmail: "Bestätigungsemail senden",
			profileImageAlt: "Dein Profilbild",
			uploadProfileImage: "Profilbild hochladen",
			firstNameTextfieldLabel: "Dein Vorname",
			firstNameTextfieldPlaceholder: "Wie sollen wir dich nennen?",
			emailTextfieldLabel: "Email",
			emailTextfieldPlaceholder: "Deine neue Email-Adresse",
			passwordTextfieldLabel: "Neues Passwort",
			passwordTextfieldPlaceholder: "Dein neues Passwort",
			passwordConfirmationTextfieldLabel: "Passwortbestätigung",
			passwordConfirmationTextfieldPlaceholder: "Wiederhole dein Passwort",
			profileImageDialog: {
				header: "Profilbild zuschneiden"
			}
		},
		plans: {
			currentPlanLead: "Dein Abo für alle dav-Apps.",
			statusFree: "Dauerhaft kostenlos",
			statusActive: "Aktiv, verlängert sich automatisch",
			statusEnding: "Gekündigt, endet mit dem aktuellen Zeitraum",
			paymentMethodLead: "Wird für die Zahlung deines Abos verwendet.",
			noPaymentMethod:
				"Du hast noch keine Zahlungsmethode hinterlegt. Sie wird hinzugefügt, wenn du ein kostenpflichtiges Abo wählst.",
			choosePlanTitle: "Abo wechseln",
			choosePlanLead:
				"Wechsle jederzeit zu einem höheren oder niedrigeren Abo.",
			title: "Abos",
			currentPlan: "Aktuelles Abo",
			upgrade: "Upgrade",
			downgrade: "Downgrade",
			changePlanSuccessMessage: "Dein Abo wurde erfolgreich geändert",
			paymentMethodCardHeader: "Deine Zahlungsmethode",
			cardExpires: "Ablaufdatum:",
			edit: "Bearbeiten",
			nextPayment: "Nächste Zahlung",
			subscriptionEnd: "Ende deines Abos",
			continueSubscription: "Abo fortführen",
			cancelSubscription: "Abo beenden",
			continueSubscriptionSuccessMessage:
				"Dein Abo wird nach dem {0} weiter verlängert",
			cancelSubscriptionSuccessMessage:
				"Dein Abo wird nach dem {0} nicht weiter verlängert",
			changePlanDialog: {
				upgradeProHeader: "Wechsel auf Pro",
				upgradeProDescription:
					"Möchtest du auf dav Pro für 10 € pro Monat wechseln?",
				downgradePlusHeader: "Wechsel auf Plus",
				downgradePlusDescription:
					"Möchtest du auf dav Plus für 3 € pro Monat wechseln?",
				downgradeFreeHeader: "Wechsel auf Free",
				downgradeFreeDescription:
					"Dein Abo wird nicht verlängert. Bis zum {0} kannst du alle Funktionen deines Abos weiter nutzen."
			}
		},
		messages: {
			sendConfirmationEmailMessage:
				"Bestätigungsemail wurde erfolgreich versendet",
			profileImageUpdateMessage:
				"Dein Profilbild wurde erfolgreich aktualisiert. Es kann einige Zeit dauern, bis das neue Profilbild in allen Apps angezeigt wird.",
			firstNameUpdateMessage: "Dein Name wurde erfolgreich aktualisiert",
			emailUpdateMessage:
				"Du erhältst eine Email zur Bestätigung deiner neuen Email-Adresse",
			passwordUpdateMessage:
				"Du erhältst eine Email zur Bestätigung deines neuen Passworts"
		},
		errors: {
			unexpectedErrorShort: "Unerwarteter Fehler ({0})",
			unexpectedErrorLong:
				"Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es später nochmal.",
			profileImageFileTooLarge: "Die Bilddatei ist zu groß",
			firstNameTooShort: "Der Name ist zu kurz",
			firstNameTooLong: "Der Name ist zu lang",
			emailInvalid: "Deine neue Email-Adresse ist ungültig",
			emailTaken: "Diese Email-Adresse wird bereits verwendet",
			passwordMissing: "Bitte gib ein Passwort ein",
			passwordConfirmationMissing: "Bitte gib dein Password nochmal ein",
			passwordConfirmationNotMatching:
				"Dein Passwort stimmt nicht mit der Passwortbestätigung überein",
			passwordTooShort: "Dein neues Passwort ist zu kurz",
			passwordTooLong: "Dein neues Passwort ist zu lang",
			emailAlreadyConfirmed: "Deine Email-Adresse ist bereits bestätigt"
		},
		save: "Speichern",
		continue: "Weiter",
		cancel: "Abbrechen"
	},
	devPage: {
		title: "Entwickler-Dashboard",
		statistics: "Statistiken",
		overline: "Für Entwickler",
		lead: "Verwalte deine Apps und sieh dir an, wie dav genutzt wird.",
		appsCount: "Apps",
		publishedCount: "Veröffentlicht",
		appsTitle: "Deine Apps",
		published: "Veröffentlicht",
		notPublished: "Nicht veröffentlicht",
		manage: "Verwalten",
		platformWeb: "Web",
		platformWindows: "Windows",
		platformAndroid: "Android",
		noApps: "Du hast noch keine Apps."
	},
	appPage: {
		statistics: "Statistiken",
		edit: "Bearbeiten",
		published: "Veröffentlicht",
		tables: "Tabellen",
		overline: "App",
		appId: "App-ID {0}",
		publishTitle: "Veröffentlichung",
		publishedText: "Die App ist veröffentlicht und für Nutzer sichtbar.",
		notPublishedText:
			"Die App ist noch nicht veröffentlicht. Veröffentliche sie, wenn sie fertig ist.",
		statisticsText: "Nutzer, aktive Nutzer und Abos dieser App.",
		showStatistics: "Statistiken ansehen",
		linksTitle: "Links",
		linksText:
			"Hier bekommen Nutzer die App. Ändern kannst du die Links über Bearbeiten.",
		open: "Öffnen",
		notSet: "Nicht hinterlegt",
		tablesCount: "{0} Tabellen in der Datenbank der App.",
		tableId: "ID {0}",
		editAppDialog: {
			header: "App bearbeiten",
			nameTextfieldLabel: "Name",
			nameTextfieldPlaceholder: "Der Name deiner App",
			descriptionTextfieldLabel: "Beschreibung",
			descriptionTextfieldPlaceholder: "Die Beschreibung deiner App",
			webLinkTextfieldLabel: "Web App",
			webLinkTextfieldPlaceholder: "Link zu deiner Web App",
			googlePlayLinkTextfieldLabel: "Google Play",
			googlePlayLinkTextfieldPlaceholder: "Link zum Google Play-Eintrag",
			microsoftStoreLinkTextfieldLabel: "Microsoft Store",
			microsoftStoreLinkTextfieldPlaceholder:
				"Link zum Microsoft Store-Eintrag",
			errors: {
				nameTooShort: "Der Name ist zu kurz",
				descriptionTooShort: "Die Beschreibung ist zu kurz",
				nameTooLong: "Der Name ist zu lang",
				descriptionTooLong: "Die Beschreibung ist zu lang",
				linkInvalid: "Der Link ist ungültig",
				unexpectedError: "Unerwarteter Fehler ({0})"
			}
		},
		publishAppDialog: {
			publishHeader: "App veröffentlichen",
			unpublishHeader: "Veröffentlichung aufheben",
			publishSubtext:
				"Bist du dir sicher, dass du diese App veröffentlichen willst?",
			unpublishSubtext:
				"Bist du dir sicher, dass du die Veröffentlichung dieser App aufheben willst?",
			confirm: "Bestätigen"
		},
		save: "Speichern",
		cancel: "Abbrechen"
	},
	statisticsPage: {
		title: "Allgemeine Statistiken",
		appTitle: "Statistiken von {0}",
		numberOfUsers: "Anzahl Nutzer",
		plans: "Abos",
		confirmations: "Email-Bestätigungen",
		confirmed: "Bestätigt",
		unconfirmed: "Unbestätigt",
		loginMethods: "Anmeldung",
		loginMethodsLead:
			"Wie sich Nutzer anmelden; wer ein Konto verknüpft hat, zählt einmal, beim zuerst verknüpften.",
		emailLogin: "Nur Email",
		googleLogin: "Google",
		appleLogin: "Apple",
		activeUsers: "Aktive Nutzer",
		daily: "Täglich",
		weekly: "Wöchentlich",
		monthly: "Monatlich",
		yearly: "Jährlich",
		month: "Monat",
		months: "Monate",
		overline: "Statistiken",
		period: "Zeitraum",
		monthlyActiveUsers: "Monatlich aktive Nutzer",
		payingUsers: "Zahlende Nutzer",
		shareOfUsers: "{0} aller Nutzer",
		confirmedOf: "{0} bestätigte Email-Adressen",
		inPeriod: "{0} im Zeitraum",
		numberOfUsersLead:
			"Nutzer nach Abo, gestapelt; die obere Kante ist die Gesamtzahl.",
		activeUsersLead:
			"Nutzer, die im letzten Tag, in der letzten Woche, im letzten Monat oder im letzten Jahr aktiv waren.",
		noData: "Für diesen Zeitraum liegen keine Daten vor."
	},
	navbarComponent: {
		pricing: "Abos",
		devDashboard: "Entwickler-Dashboard",
		account: "Mein Konto",
		accountMenu: "Konto",
		login: "Anmelden",
		logout: "Abmelden",
		signup: "Registrieren"
	},
	footerComponent: {
		contact: "Kontakt",
		privacy: "Datenschutzerklärung"
	},
	misc: {
		expiredSessionDialog: {
			header: "Deine Sitzung ist abgelaufen",
			description: "Bitte lade die Seite neu und versuche es nochmal.",
			reload: "Seite neu laden"
		},
		pricing: {
			free: {
				storage: "2 GB",
				amount: "0 €",
				tagline: "Alles, was du für den Start brauchst"
			},
			plus: {
				storage: "15 GB",
				price: "3 € pro Monat",
				amount: "3 €",
				tagline: "Mehr Speicher und Extras in den Apps"
			},
			pro: {
				storage: "50 GB",
				price: "10 € pro Monat",
				amount: "10 €",
				tagline: "Alles, was dav zu bieten hat"
			},
			popular: "Beliebt",
			perMonth: "pro Monat",
			forever: "für immer",
			choose: "Abo wählen",
			getStarted: "Jetzt loslegen",
			included: "enthalten",
			notIncluded: "nicht enthalten",
			onlineStorage: "Online-Speicher",
			accessData: "Zugriff auf deine Daten von jedem Gerät",
			noAds: "Keine Werbung",
			storyline: {
				articleSummariesFeature: "Prägnante Artikelzusammenfassungen",
				feedPersonalizationFeature:
					"Optimierte Personalisierung deines Feeds"
			},
			pocketlib: {
				freeShipping: "Kostenloser Versand"
			},
			universalsoundboard: {
				outputDeviceFeature: "Ändere das Ausgabegerät",
				hotkeyFeature: "Ordne Tastenkombinationen zu Sounds zu"
			}
		},
		messages: {
			passwordResetMessage:
				"Du bekommst eine Email mit Anweisungen, um dein Passwort zurückzusetzen.",
			confirmUserMessage:
				"Deine Email-Adresse wurde erfolgreich verifiziert",
			saveNewEmailMessage: "Deine neue Email-Adresse wurde gespeichert",
			saveNewPasswordMessage: "Dein neues Passwort wurde gespeichert",
			resetNewEmailMessage:
				"Deine Email-Adresse wurde zurückgesetzt. Du kannst dich nun wieder mit deiner alten Email-Adresse anmelden.",
			errorMessage:
				"Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es nochmal."
		}
	}
}

export var deDE = {
	...deDefaults,
	lang: "de-DE"
}

export var deAT = {
	...deDefaults,
	lang: "de-AT"
}

export var deCH = {
	...deDefaults,
	lang: "de-CH"
}
//#endregion

export const supportedLocales = [
	enDefaults.lang,
	enUS.lang,
	enGB.lang,
	deDefaults.lang,
	deDE.lang,
	deAT.lang,
	deCH.lang
]

export function getLocale(lang: string | boolean) {
	if (lang == null || typeof lang == "boolean") {
		lang = enDefaults.lang
	} else {
		lang = lang.toLowerCase()
	}

	if (lang.startsWith("en")) {
		if (lang == "en-gb") return enGB
		else return enUS
	} else if (lang.startsWith("de")) {
		if (lang == "de-at") return deAT
		else if (lang == "de-ch") return deCH
		else return deDE
	}

	return enUS
}
