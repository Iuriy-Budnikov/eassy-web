import home from './parts/en-home';
import watch from './parts/en-watch';
import features from './parts/en-features';
import free from './parts/en-free';
import compare from './parts/en-compare';
import alternatives from './parts/en-alternatives';
import roundups from './parts/en-roundups';
import exercises from './parts/en-exercises';
import glossary from './parts/en-glossary';
import guides from './parts/en-guides';
import programs from './parts/en-programs';

/**
 * The site's copy in English, the source every other Site language is
 * translated from (docs/translation.md). The other languages' files have the
 * same shape, checked by the `Messages` type.
 *
 * A few strings carry `<strong>` or `<a>`: they are rendered as HTML, and the
 * markup must survive translation unchanged.
 */
/** A word's forms by Intl.PluralRules category; a language fills the ones it has. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

const en = {
	home,
	watch,
	features,
	free,
	compare,
	alternatives,
	roundups,
	exercises,
	glossary,
	guides,
	programs,
	common: {
		download: 'Download',
		seeMore: 'See more',
		menu: { open: 'Menu', close: 'Close menu' },
		home: 'Home',
		footer: {
			label: 'Footer',
			training: 'Training',
			watch: 'Apple Watch',
			tools: 'Tools',
			privacy: 'Privacy',
			terms: 'Terms',
			support: 'Support',
			cookies: 'Cookies'
		},
		switcher: {
			label: 'Language',
			current: 'English'
		},
		cookie: {
			text: 'We use analytics cookies to understand how the site is used. Nothing is collected until you accept. See our <a href="{privacy}">Privacy Policy</a>.',
			decline: 'Decline',
			accept: 'Accept'
		},
		badge: { kicker: 'Download on the', wordmark: 'App Store' },
		breadcrumb: 'Breadcrumb',
		close: {
			title: 'Log every set on your wrist.',
			lead: 'eassy is a free strength tracker for iPhone and Apple Watch.',
			meta: 'No account. Your data stays on your iPhone.'
		},
		units: 'Units',
		questions: 'Questions? Answers.'
	},

	tools: {
		crumb: 'Tools',
		title: 'Free strength training calculators — eassy',
		description:
			'Free calculators for lifters: estimate your one rep max, plan your training weights and work out the plates to load. No sign-up.',
		heading: 'Tools for lifters.',
		intro: 'Free calculators for planning your training. No sign-up, nothing to install.',
		byLift: '{tool} by lift',
		oneRepMax: {
			name: 'One rep max calculator',
			summary: 'Estimate your 1RM from any set of 1 to 12 reps.'
		},
		plates: {
			name: 'Plate calculator',
			summary: 'See which plates to load on each side of the bar, in kg or lb.'
		},
		warmUp: {
			name: 'Warm-up calculator',
			summary:
				'Get warm-up sets for any working weight, rounded to plates you can load.'
		},
		rpe: {
			name: 'RPE chart',
			summary:
				'See the % of your 1RM for 1 to 12 reps at RPE 6 to 10, or the weights from your own max.'
		},
		dots: {
			name: 'DOTS calculator',
			summary: 'Score your powerlifting total against lifters of any bodyweight.'
		},
		wilks: {
			name: 'Wilks calculator',
			summary: 'Your Wilks and Wilks2 score from bodyweight and total.'
		},
		ipfGl: {
			name: 'IPF GL calculator',
			summary: 'IPF GL points for classic or equipped powerlifting and bench press.'
		}
	},

	oneRepMax: {
		title: 'One Rep Max Calculator (1RM) — Free, kg & lb — eassy',
		description:
			'Estimate your one rep max from any set of 1 to 12 reps. Uses the Epley formula and compares it with Brzycki and Lombardi. Works in kg and lb.',
		ldDescription:
			'Estimate your one rep max (1RM) from the weight and reps of any set, with the Epley, Brzycki and Lombardi formulas.',
		name: 'One rep max calculator',
		claim: ['Know your max.', 'Skip the test.'],
		lead: 'Enter one hard set. Get the <strong>most you could lift for a single rep</strong> — no spotter, no max-out day.',
		percent: {
			title: ['Every percentage.', 'One table.'],
			intro:
				'Most programs prescribe weights as a percentage of your one rep max. Here is each one from yours, rounded to what you can load on the bar.'
		},
		formulas: {
			title: 'One set. Three formulas.',
			intro:
				'Each formula turns a set into an estimate a little differently. A single rep returns the weight itself; the gap between them grows with every rep after that.',
			used: 'Used above',
			compare: 'For comparison',
			epley: {
				expression: 'weight × (1 + reps ÷ 30)',
				note: 'The most widely used, and the one eassy uses in the app.'
			},
			brzycki: {
				expression: 'weight × 36 ÷ (37 − reps)',
				note: 'Reads lower than Epley below 10 reps and meets it at 10.'
			},
			lombardi: {
				expression: 'weight × reps^0.10',
				note: 'A power curve that rises fast over the first few reps, then flattens.'
			}
		},
		questions: [
			{
				q: 'How accurate is an estimated one rep max?',
				a: 'From a hard set of 2–6 reps, the estimate is usually within a few percent of what you could actually lift. It gets less reliable as reps rise, and it assumes the set was close to failure — a set with plenty left in the tank will read low.'
			},
			{
				q: 'Why only up to {max} reps?',
				a: 'The formulas are fitted to heavy, low-rep sets. Past about 10–12 reps, muscular endurance matters more than strength and the formulas drift apart quickly, so {max} is where this calculator stops.'
			},
			{
				q: 'Which formula should I use?',
				a: 'Pick one and stick with it — a consistent estimate tracks your progress better than switching between them. Epley is the most common, and it is the one eassy uses in the app.'
			},
			{
				q: 'How do I use my 1RM to choose working weights?',
				a: 'Most programs prescribe weights as a percentage of your one rep max: around 85% for sets of 5, around 75% for sets of 8, and around 65% for sets of 12. The table above works out each weight from your max.'
			},
			{
				q: 'Should I test a true one rep max instead?',
				a: 'You can, with a spotter and a proper warm-up, but it is slow to recover from and carries more risk of injury. For most lifters, re-estimating from a hard set every few weeks is enough.'
			}
		],
		app: {
			title: ['Your max, kept current.', 'Every set you log.'],
			text: '<strong>eassy works out an estimated max for every exercise</strong> from your best logged set, with the same Epley formula, on iPhone and Apple Watch. Smart Progression then suggests the next weight to try.'
		},
		calc: {
			yourSet: 'Your set',
			weight: 'Weight',
			less: 'Less weight',
			more: 'More weight',
			reps: 'Reps',
			estimated: 'Estimated one rep max',
			from: 'From {weight} × {reps}, with the Epley formula.',
			enter: 'Enter the weight you lifted.'
		},
		repsWord: { one: 'rep', other: 'reps' } as PluralForms,
		table: {
			caption: 'Training weights by percentage of your one rep max',
			percent: '% of 1RM',
			weight: 'Weight',
			reps: 'Reps, roughly'
		},
		toPlates:
			'Load any of these with the <a href="{href}">plate calculator</a>: it shows the plates for each side of the bar.',
		toWarmUp:
			'The <a href="{href}">warm-up calculator</a> works out the sets that lead up to your working weight.',
		toRpe:
			'Training by RPE? The <a href="{href}">RPE chart</a> turns your max into a weight for any reps and RPE.',
		toScore:
			'Powerlifter? Add up your squat, bench and deadlift and the <a href="{href}">DOTS calculator</a> scores the total against lifters of any bodyweight.',
		byLift: 'By lift',
		allLifts: 'All lifts',
		variant: {
			more: 'How the estimate is worked out, and how it compares across formulas, is on the <a href="{href}">one rep max calculator</a>.'
		}
	},

	lifts: {
		bench: {
			name: 'Bench press',
			short: 'Bench',
			title: 'Bench Press 1RM Calculator — Free, kg & lb — eassy',
			description:
				'Estimate your bench press one rep max from any set of 1 to 12 reps, then see your training weights from 50% to 100% of it. Works in kg and lb.',
			calculator: 'Bench press 1RM calculator',
			claim: ['Your bench max.', 'No spotter needed.'],
			lead: 'Enter one hard set of bench press. Get your estimated one rep max, and the weight for every percentage you train at.',
			percent: {
				title: ['Your bench press weights.', 'Every percentage.'],
				intro:
					'Most programs prescribe weights as a percentage of your one rep max. Here is each one from your bench press max, rounded to what you can load on the bar.'
			},
			testing: {
				title: 'Testing a true bench max.',
				intro: 'If you do want to max out, set it up so a missed rep costs nothing.',
				steps: [
					'Bench with a spotter, or with the safety arms set just below your chest at the bottom.',
					'Warm up in four or five sets, cutting the reps as the weight climbs: around 50%, 70%, 80% and 90% of the max you expect.',
					'Touch your chest on every rep and press without a bounce. A bounced rep reads high.',
					'Rest 3–5 minutes between heavy singles, and stop the day a rep slows to a grind.'
				]
			},
			questions: [
				{
					q: 'Is my bench press 1RM good?',
					a: 'It depends on your bodyweight, sex and how long you’ve trained, so no single number can say. Compare your bench max with your own from a few months ago instead: a steady climb is the sign your training is working.'
				},
				{
					q: 'What percentage of my 1RM should I bench for 5×5?',
					a: 'Around 75–80% for most lifters; the table above shows the weight. If the last set is a grind, take off 5% next time.'
				},
				{
					q: 'Do paused reps change the estimate?',
					a: 'A little: paused reps read lower than touch-and-go. Estimate from reps done the way you usually train them, and do them the same way each time.'
				},
				{
					q: 'How often should I re-estimate my bench max?',
					a: 'Every four to six weeks, or at the end of a training block. Use a hard set of 3–5 reps with clean form, not one that broke down.'
				}
			]
		},
		squat: {
			name: 'Squat',
			short: 'Squat',
			title: 'Squat 1RM Calculator — Free, kg & lb — eassy',
			description:
				'Estimate your squat one rep max from any set of 1 to 12 reps, then see your training weights from 50% to 100% of it. Works in kg and lb.',
			calculator: 'Squat 1RM calculator',
			claim: ['Your squat max.', 'Without the grind.'],
			lead: 'Enter one hard set of squats. Get your estimated one rep max, and the weight for every percentage you train at.',
			percent: {
				title: ['Your squat weights.', 'Every percentage.'],
				intro:
					'Most programs prescribe weights as a percentage of your one rep max. Here is each one from your squat max, rounded to what you can load on the bar.'
			},
			testing: {
				title: 'Testing a true squat max.',
				intro: 'If you do want to max out, set it up so a missed rep costs nothing.',
				steps: [
					'Squat inside a rack with the safety pins set just below the bottom of your squat.',
					'Warm up in four or five sets, cutting the reps as the weight climbs: around 50%, 70%, 80% and 90% of the max you expect.',
					'Hit the same depth on every rep, warm-ups included. A rep that cuts depth isn’t a max.',
					'Rest 3–5 minutes between heavy singles, and stop the day a rep slows to a grind.'
				]
			},
			questions: [
				{
					q: 'Is my squat 1RM good?',
					a: 'It depends on your bodyweight, sex and how long you’ve trained, so no single number can say. Compare your squat max with your own from a few months ago instead: a steady climb is the sign your training is working.'
				},
				{
					q: 'Does squat depth change my estimate?',
					a: 'Yes. A half squat moves more weight than a full one, so estimate from sets at the depth you normally train, or the number won’t match your working weights.'
				},
				{
					q: 'High bar or low bar?',
					a: 'Most lifters squat a little more low bar. If you train both, keep a separate estimate for each.'
				},
				{
					q: 'How often should I re-estimate my squat max?',
					a: 'Every four to six weeks, or at the end of a training block. Use a hard set of 3–5 reps at full depth.'
				}
			]
		},
		deadlift: {
			name: 'Deadlift',
			short: 'Deadlift',
			title: 'Deadlift 1RM Calculator — Free, kg & lb — eassy',
			description:
				'Estimate your deadlift one rep max from any set of 1 to 12 reps, then see your training weights from 50% to 100% of it. Works in kg and lb.',
			calculator: 'Deadlift 1RM calculator',
			claim: ['Your deadlift max.', 'Without the max-out.'],
			lead: 'Enter one hard set of deadlifts. Get your estimated one rep max, and the weight for every percentage you train at.',
			percent: {
				title: ['Your deadlift weights.', 'Every percentage.'],
				intro:
					'Most programs prescribe weights as a percentage of your one rep max. Here is each one from your deadlift max, rounded to what you can load on the bar.'
			},
			testing: {
				title: 'Testing a true deadlift max.',
				intro: 'If you do want to max out, keep every rep one you could repeat.',
				steps: [
					'Pull from the floor with full-size plates, so the bar starts at its standard height.',
					'Warm up in four or five sets, cutting the reps as the weight climbs: around 50%, 70%, 80% and 90% of the max you expect.',
					'Reset at the bottom of every rep. Touch-and-go reps bounce off the floor and read high.',
					'End the attempt the moment your back rounds. A max that changes shape isn’t one to train from.'
				]
			},
			questions: [
				{
					q: 'Is my deadlift 1RM good?',
					a: 'It depends on your bodyweight, sex and how long you’ve trained, so no single number can say. Compare your deadlift max with your own from a few months ago instead: a steady climb is the sign your training is working.'
				},
				{
					q: 'How many reps should I estimate from?',
					a: 'Three to five. Grip and lower back tire quickly in the deadlift, so a set of 10 usually reads lower than your strength.'
				},
				{
					q: 'Do straps change my max?',
					a: 'They can: straps take grip out of it, so a strapped max often reads higher. Estimate from the sets you’d test with.'
				},
				{
					q: 'Sumo or conventional?',
					a: 'Most lifters are stronger in one than the other. If you train both, keep a separate estimate for each.'
				}
			]
		}
	},

	plates: {
		title: 'Plate Calculator — Barbell Plates per Side, kg & lb — eassy',
		description:
			'Enter a target weight and see which plates to load on each side of the bar. Choose your bar and the plates your gym has. Works in kg and lb.',
		ldDescription:
			'Work out which plates to load on each side of a barbell for any target weight, in kg or lb, for your bar and the plates you have.',
		eyebrow: 'Plate calculator',
		claim: ['Any weight.', 'Loaded right.'],
		lead: 'Enter the weight you want on the bar. See the <strong>plates to load on each side</strong>, for your bar and the plates your gym has.',
		toOneRepMax:
			'Know your max? The <a href="{href}">one rep max calculator</a> gives your weight at every percentage.',
		toWarmUp:
			'Building up to a heavy set? The <a href="{href}">warm-up calculator</a> works out the sets on the way up.',
		loading: {
			title: ['Load it right.', 'Every time.'],
			intro:
				'A few habits keep the bar level, the plates put, and the number on it the one you meant to lift.',
			steps: [
				{
					title: 'Heaviest on first.',
					text: 'Slide the big plates on against the inner collar, then the smaller ones outside them. The calculator lists them in that order.'
				},
				{
					title: 'Same on both sides.',
					text: 'Load one side, then mirror it on the other before you lift. An uneven bar tips and twists, even by a small plate.'
				},
				{
					title: 'Collar every set.',
					text: 'Clip the plates in place so they can’t creep along the sleeve. Spring clips weigh next to nothing; competition collars weigh 2.5 kg each.'
				}
			]
		},
		questions: [
			{
				q: 'Does the target weight include the bar?',
				a: 'Yes. Enter the total you want to lift, bar included, and the calculator takes the bar off before working out the plates for each side.'
			},
			{
				q: 'How much does a barbell weigh?',
				a: 'A standard Olympic barbell weighs 20 kg, sold as 45 lb in the US (it is really 44 lb). A women’s Olympic bar weighs 15 kg, or 35 lb. If yours is stamped with something else, choose Custom and type it in.'
			},
			{
				q: 'How much does an EZ bar weigh?',
				a: 'It depends on the make: anything from about 7 to 13 kg, or 15 to 30 lb. The calculator assumes 10 kg or 25 lb; check the stamp on yours and use Custom if it differs.'
			},
			{
				q: 'Why can’t it load my exact weight?',
				a: 'Plates go on in pairs, so the smallest jump is twice your smallest plate: 5 lb with 2.5 lb plates, 2.5 kg with 1.25 kg plates. When the target falls between, the calculator loads the closest weight under it and tells you the next one up.'
			},
			{
				q: 'Can I mix kg and lb plates?',
				a: 'You can, but the totals stop being round: a 20 kg plate is 44.1 lb, and a 45 lb plate is 20.4 kg. The calculator works in one unit at a time, so pick the one your plates are marked in.'
			},
			{
				q: 'Do collars count toward the weight?',
				a: 'Spring clips are light enough to ignore. Competition collars weigh 2.5 kg each, so add 5 kg to the bar with Custom if you use them.'
			}
		],
		app: {
			title: ['The next weight.', 'Suggested every set.'],
			text: '<strong>Smart Progression suggests the next weight to try</strong> for every exercise, from the sets you log on iPhone and Apple Watch. Load it, lift it, log it.'
		},
		calc: {
			label: 'Plate calculator',
			yourBar: 'Your bar',
			target: 'Target weight',
			less: 'Less weight',
			more: 'More weight',
			bar: 'Bar',
			bars: { barbell: 'Barbell', womens: 'Women’s', ez: 'EZ bar', custom: 'Custom' },
			barWeight: 'Bar weight',
			plates: 'Plates you have',
			plateLabel: '{weight} {unit} plates',
			eachSide: 'Each side',
			noPlates: 'No plates',
			tooHeavy: 'That’s past any lift on record. Enter up to {max} {unit}.',
			empty: 'Enter the weight you want on the bar.',
			barOnly: '{target} is no more than the bar itself: {bar} on its own.',
			exact: '<strong>{total}</strong>: the {bar} bar and {side} on each side.',
			short: '<strong>{short} short of {target}.</strong> {total} is the closest you can load with these plates.',
			next: 'Next up: {next}.'
		}
	},

	warmUp: {
		title: 'Warm-Up Calculator — Barbell Warm-Up Sets, kg & lb — eassy',
		description:
			'Enter your working weight and get warm-up sets from the empty bar up, rounded to the plates you have, with the plates for each side. Works in kg and lb.',
		ldDescription:
			'Work out warm-up sets for any working weight, from the empty bar up, rounded to the plates you have, in kg or lb.',
		eyebrow: 'Warm-up calculator',
		claim: ['Ramp up.', 'Then lift heavy.'],
		lead: 'Enter the weight of your work sets. Get the <strong>warm-up sets that build up to it</strong>, from the empty bar, each one rounded to plates you can load.',
		toOneRepMax:
			'Training off percentages? The <a href="{href}">one rep max calculator</a> gives your weight at each one.',
		why: {
			title: ['Build to it.', 'Set by set.'],
			intro:
				'A few sets of the lift itself, heavier and shorter as they climb, get you to the first work set ready, not tired.',
			steps: [
				{
					title: 'Start with the empty bar.',
					text: 'Two easy sets with just the bar let you groove the movement and work through the full range before any weight goes on.'
				},
				{
					title: 'Heavier, with fewer reps.',
					text: 'Each jump adds weight and takes reps away, so you feel the load build without spending energy you need later.'
				},
				{
					title: 'Rest briefly, then work.',
					text: 'About a minute between warm-up sets is plenty. Take your usual rest before the first work set.'
				}
			]
		},
		questions: [
			{
				q: 'How many warm-up sets should I do?',
				a: 'Three to five for most lifters. The calculator starts with two sets on the empty bar and adds up to three more at 40, 60 and 80% of your working weight. A light working weight gets fewer, because some steps would land on the same weight.'
			},
			{
				q: 'Do warm-up sets count toward my training volume?',
				a: 'Usually not. They are light and short enough not to tire you, so most lifters count only their work sets.'
			},
			{
				q: 'Why aren’t the weights exactly 40, 60 and 80%?',
				a: 'Each one is rounded to the nearest weight your bar and plates can make. The calculator uses the plates you set in the plate calculator, so leave a plate size out there and the sets change to match.'
			},
			{
				q: 'Should I warm up before every exercise?',
				a: 'Do a full ramp before the first heavy lift of the session, and before any lift that uses different muscles. For a lift that works muscles you’ve already warmed up, one or two sets around 60 and 80% are usually enough.'
			},
			{
				q: 'What if my working weight is barely more than the bar?',
				a: 'Then the bar is your warm-up. Do a set or two with it, then your work sets.'
			}
		],
		app: {
			title: ['Log your warm-ups.', 'Only work sets count.'],
			text: '<strong>Mark a set as a warm-up in eassy</strong>, on iPhone or Apple Watch, and it’s kept out of your training volume and recovery.'
		},
		calc: {
			label: 'Warm-up calculator',
			yourLift: 'Your lift',
			working: 'Working weight',
			less: 'Less weight',
			more: 'More weight',
			platesNote: 'Plates are the ones you set in the <a href="{href}">plate calculator</a>.',
			ramp: 'Warm-up sets',
			weight: 'Weight',
			reps: 'Reps',
			eachSide: 'Each side',
			emptyBar: 'Empty bar',
			workSets: 'Work sets',
			barOnly: 'No plates',
			openPlates: 'Plates for {weight} in the plate calculator',
			empty: 'Enter the weight of your work sets.',
			tooHeavy: 'That’s past any lift on record. Enter up to {max} {unit}.',
			atBar: '{working} is no more than the bar itself. Do a set or two with the empty bar, then your work sets.',
			short: '<strong>{short} short of {working}.</strong> {total} is the closest your plates can load, so the sets build to that.',
			howTo: 'Rest about a minute between warm-up sets. Choose a set to open it in the plate calculator.'
		}
	},

	rpe: {
		title: 'RPE Chart — RPE & RIR to % of 1RM, 1–12 Reps — eassy',
		description:
			'RPE and RIR chart for 1 to 12 reps: the % of your one rep max for each, from the Epley formula. Enter your 1RM to get the weights in kg or lb.',
		ldDescription:
			'An RPE and RIR chart that turns reps and reps in reserve into a percentage of your one rep max, and into weights from your own max, in kg or lb.',
		eyebrow: 'RPE chart',
		claim: ['Rate the set.', 'Find the weight.'],
		lead: 'Pick your reps and how many you’ll leave in the tank. The chart gives <strong>the share of your one rep max that set takes</strong>, or the weight itself once you enter your max.',
		toOneRepMax:
			'Don’t know your max? The <a href="{href}">one rep max calculator</a> estimates it from any hard set, then brings you back here with it.',
		read: {
			title: ['Count what’s left.', 'Not how it felt.'],
			intro:
				'RPE here is about one set, scored by the reps you still had when you racked the bar. RIR is the same count, said the other way.',
			steps: [
				{
					tag: 'RPE',
					title: 'Reps left, on a 10-point scale.',
					text: 'RPE 10 means nothing left. 9 means one more rep was there, 8 means two. A half step, like 8.5, means maybe one more.'
				},
				{
					tag: 'RIR',
					title: 'Reps in reserve.',
					text: 'RIR counts those reps directly: RPE 8 is RIR 2. Every column is headed with both, so a program written either way reads off the same chart.'
				},
				{
					tag: 'Reading it',
					title: 'Across, then down.',
					text: 'Find your reps on the left and the RPE your program asks for along the top. Where they meet is the share of your max to load.'
				}
			]
		},
		source: {
			title: 'Where the numbers come from.',
			intro:
				'Each cell adds the reps you did to the reps you left, and runs the total through the Epley formula, the same one the one rep max calculator uses.',
			expression: '% of 1RM = 1 ÷ (1 + (reps + RIR) ÷ 30)',
			caveat:
				'A single to failure is 100%. Epley is roughest at singles, where it reads a few points under other charts, and where reps and RIR together pass 12. Treat those cells as a starting point and let the bar have the last word.',
			refs: [
				'Epley B. <em>Poundage chart.</em> Boyd Epley Workout. Lincoln, NE: Body Enterprises; 1985.',
				'Helms ER, Cronin J, Storey A, Zourdos MC. <em>Application of the repetitions in reserve-based rating of perceived exertion scale for resistance training.</em> Strength and Conditioning Journal. 2016;38(4):42–49.'
			]
		},
		questions: [
			{
				q: 'What is RPE in lifting?',
				a: 'Rate of perceived exertion: how hard a set was, on a scale of 1 to 10. In strength training it is scored by reps in reserve, so RPE 10 is a set to failure and RPE 8 leaves two reps in the tank.'
			},
			{
				q: 'What is the difference between RPE and RIR?',
				a: 'They measure the same thing from opposite ends. RIR counts the reps you had left; RPE is 10 minus that. RPE 7 is RIR 3.'
			},
			{
				q: 'What RPE should I train at?',
				a: 'Most work sets land between RPE 7 and 9: hard enough to build strength, with a rep or two left so you keep good form and recover for the next session. Save RPE 10 for the occasional test.'
			},
			{
				q: 'Why do other RPE charts give slightly different numbers?',
				a: 'Each chart comes from a different formula or set of lifters. This one uses Epley so it agrees with our one rep max calculator; others, such as the one from Reactive Training Systems, read a few points higher on singles. The gap is smaller than your strength swings from day to day.'
			},
			{
				q: 'How do I know my RPE during a set?',
				a: 'When you rack the bar, ask how many more clean reps you could have done. Lifters new to it tend to underestimate what they had left, so film a few sets or take one to failure now and then to calibrate.'
			}
		],
		app: {
			title: ['Rate the workout.', 'eassy sets the next weight.'],
			text: '<strong>After each workout in eassy, rate how hard it felt</strong> on Apple’s 0–10 effort scale. It’s one rating for the whole session, not for each set, and Smart Progression uses it: after a maximal day it holds your weight, after an easy one it adds a little more.'
		},
		calc: {
			label: 'RPE chart',
			yourMax: 'Your one rep max',
			less: 'Less weight',
			more: 'More weight',
			empty: 'Enter your one rep max to see weights. Until then, the chart shows % of 1RM.',
			filled: 'Weights are rounded to {step} {unit}, a pair of the smallest plates.',
			tooHeavy: 'That’s past any lift on record. Enter up to {max} {unit}.',
			legend: 'Reps down the side, RPE and RIR across the top.',
			caption: 'Percentage of one rep max by reps and RPE',
			rpe: 'RPE',
			rir: 'RIR',
			openPlates: 'Plates for {weight} in the plate calculator',
			foot: 'The <a href="{href}">plate calculator</a> shows the plates for any of these weights.'
		}
	},

	strength: {
		names: { wilks: 'Wilks', wilks2: 'Wilks2', dots: 'DOTS', ipfGl: 'IPF GL' },
		calc: {
			sex: 'Sex',
			men: 'Men',
			women: 'Women',
			equipment: 'Equipment',
			classic: 'Classic',
			equipped: 'Equipped',
			event: 'Event',
			powerlifting: 'Powerlifting',
			benchOnly: 'Bench only',
			bodyweight: 'Bodyweight',
			total: 'Total',
			bench: 'Bench press',
			singleLift:
				'Made for the total of squat, bench and deadlift. Enter a single lift instead and you get that lift’s score.',
			benchNote: 'For a bench press meet, switch to Bench only and enter your best bench.',
			bodyweightTooHeavy: 'Enter a bodyweight up to {max} {unit}.',
			totalTooHeavy: 'That’s past any total on record. Enter up to {max} {unit}.',
			others: 'The same total in the other scores',
			ipfGlDefault: 'Classic powerlifting'
		},
		table: {
			coefficient: 'Coefficient'
		},
		app: {
			title: ['Track every lift.', 'Watch the total climb.'],
			text: '<strong>eassy keeps an estimated 1RM and your best weight for every exercise</strong>, squat, bench and deadlift included, and marks each set that beats your record. It doesn’t score your total; this page does that, from the numbers eassy tracks.'
		},
		wilks: {
			name: 'Wilks calculator',
			title: 'Wilks Calculator — Wilks & Wilks2 Score, kg & lb — eassy',
			description:
				'Work out your Wilks score from sex, bodyweight and total, with the 2020 Wilks2 score beside it. Published coefficients, kg and lb, no sign-up.',
			ldDescription:
				'A Wilks calculator that scores a powerlifting total by sex and bodyweight with the original Wilks formula and with Wilks2 (2020).',
			eyebrow: 'Wilks calculator',
			claim: ['Heavier isn’t stronger.', 'Wilks shows who is.'],
			lead: 'Enter your bodyweight and total. Wilks <strong>scores the total against lifters of every bodyweight</strong>, so a 60 kg lifter and a 120 kg lifter can be ranked on one list.',
			scale: {
				title: ['One number,', 'every weight class.'],
				intro:
					'Bigger lifters lift more, but not in proportion to their size. Wilks multiplies your total by a coefficient that shrinks as bodyweight grows, so the score reflects strength for your size.',
				steps: [
					{
						tag: 'Wilks',
						title: 'The classic, from 1995.',
						text: 'Robert Wilks’ formula was the IPF’s best-lifter score until the end of 2018, and most federations, records and forum posts still quote it.'
					},
					{
						tag: 'Wilks2',
						title: 'The 2020 update.',
						text: 'Wilks rebalanced his coefficients in 2020 so that men and women, and the lightest and heaviest classes, line up better with the middle ones. It runs on a higher scale, so compare Wilks2 only with Wilks2.'
					},
					{
						tag: 'Reading it',
						title: 'For comparing, not grading.',
						text: 'A score only means something next to other scores from the same formula: your last meet, a training partner, a ranking. It says nothing about your lifts on their own.'
					}
				]
			},
			source: {
				title: 'Where the numbers come from.',
				intro:
					'Both versions divide a fixed number by a polynomial in your bodyweight, x, in kg, and multiply the result by your total in kg. Pounds are converted first.',
				expressions: [
					'Wilks = total × 500 ÷ (a + bx + cx² + dx³ + ex⁴ + fx⁵)',
					'Wilks2 = total × 600 ÷ (a + bx + cx² + dx³ + ex⁴ + fx⁵)'
				],
				caveat:
					'The polynomials go wrong at the extremes, so bodyweight is held within range: 40 to 201.9 kg for men and 26.51 to 154.53 kg for women in Wilks, 40 to 200.95 kg and 40 to 150.95 kg in Wilks2. Outside it, you get the score at the nearest edge.',
				refs: [
					'Wilks R. <em>Wilks formula.</em> Adopted by the International Powerlifting Federation and used until the end of 2018.',
					'Wilks R. <em>Wilks Formula 2 released.</em> Powerlifting Australia; 28 February 2020.',
					'Vanderburgh PM, Batterham AM. <em>Validation of the Wilks powerlifting formula.</em> Medicine &amp; Science in Sports &amp; Exercise. 1999;31(12):1869–1875.'
				]
			},
			questions: [
				{
					q: 'What is a Wilks score?',
					a: 'A powerlifting total adjusted for bodyweight and sex, so lifters of different sizes can be compared. Your total is multiplied by a coefficient from the Wilks formula that gets smaller as bodyweight goes up.'
				},
				{
					q: 'How do I calculate my Wilks score?',
					a: 'Add your best squat, bench press and deadlift, then enter that total with your bodyweight and sex. The calculator works out your coefficient and multiplies it by the total, in kg or lb.'
				},
				{
					q: 'What is the difference between Wilks and Wilks2?',
					a: 'Wilks2 is Robert Wilks’ 2020 revision. It has new coefficients that bring men and women, and the lightest and heaviest lifters, closer into line, and it uses 600 in place of 500, so its scores run higher. The two scales can’t be mixed.'
				},
				{
					q: 'Does the IPF still use Wilks?',
					a: 'No. The IPF used Wilks until the end of 2018, then IPF Points for 2019, and has scored best lifters with IPF GL since 2020. Many other federations still use Wilks or DOTS.'
				},
				{
					q: 'Can I use Wilks for one lift?',
					a: 'The formula was made for the three-lift total, but the maths works the same on a single lift, so you can enter your bench or deadlift to compare that lift. Compare it only with other single-lift scores.'
				}
			]
		},
		dots: {
			name: 'DOTS calculator',
			title: 'DOTS Calculator — Powerlifting DOTS Score, kg & lb — eassy',
			description:
				'Work out your DOTS score from sex, bodyweight and total, with Wilks and IPF GL beside it. Published coefficients, kg and lb, no sign-up.',
			ldDescription:
				'A DOTS calculator that scores a powerlifting total by sex and bodyweight with the published DOTS coefficients.',
			eyebrow: 'DOTS calculator',
			claim: ['Your total,', 'at any bodyweight.'],
			lead: 'Enter your bodyweight and total. DOTS <strong>scores the total so lifters of every size can be compared</strong>, the number powerlifting rankings put beside each result.',
			scale: {
				title: ['Strength for your size.', 'Not just strength.'],
				intro:
					'A heavier lifter moves more weight, but less per kilo of bodyweight. DOTS multiplies your total by a coefficient that falls as bodyweight rises, so the score reflects strength for your size.',
				steps: [
					{
						tag: 'DOTS',
						title: 'Made to replace Wilks.',
						text: 'The German federation BVDK introduced DOTS after the IPF moved away from Wilks. It is fitted to recent results and is now the score OpenPowerlifting shows beside every meet.'
					},
					{
						tag: 'Scale',
						title: 'Close to Wilks.',
						text: 'DOTS uses the same 500-point scale as the original Wilks, so the two numbers sit near each other, though never quite the same.'
					},
					{
						tag: 'Reading it',
						title: 'For comparing, not grading.',
						text: 'A score only means something next to other DOTS scores: your last meet, a training partner, a ranking. It says nothing about your lifts on their own.'
					}
				]
			},
			source: {
				title: 'Where the numbers come from.',
				intro:
					'DOTS divides 500 by a polynomial in your bodyweight, x, in kg, and multiplies the result by your total in kg. Pounds are converted first.',
				expressions: ['DOTS = total × 500 ÷ (a + bx + cx² + dx³ + ex⁴)'],
				caveat:
					'Bodyweight is held within the formula’s range: 40 to 210 kg for men and 40 to 150 kg for women. Outside it, you get the score at the nearest edge.',
				refs: [
					'Konertz T. <em>DOTS formula.</em> Bundesverband Deutscher Kraftdreikämpfer (BVDK).',
					'OpenPowerlifting. <em>Coefficients: DOTS.</em> openpowerlifting.org, the open archive of powerlifting meet results.'
				]
			},
			questions: [
				{
					q: 'What is a DOTS score?',
					a: 'A powerlifting total adjusted for bodyweight and sex, so lifters of different sizes can be compared. Your total is multiplied by a coefficient from the DOTS formula that gets smaller as bodyweight goes up.'
				},
				{
					q: 'What does DOTS stand for?',
					a: 'Dynamic Objective Team Scoring. Its author, Tim Konertz, has said the name came first and the words were found to fit it.'
				},
				{
					q: 'Is DOTS better than Wilks?',
					a: 'DOTS was fitted to more recent results, and it treats the lightest and heaviest lifters more evenly than the original Wilks. Neither is exact; use the one your federation or ranking uses.'
				},
				{
					q: 'Can I use DOTS for one lift?',
					a: 'The formula was made for the three-lift total, but the maths works the same on a single lift, so you can enter your bench or deadlift to compare that lift. Compare it only with other single-lift scores.'
				}
			]
		},
		ipfGl: {
			name: 'IPF GL calculator',
			title: 'IPF GL Calculator — IPF GL Points, Classic & Equipped — eassy',
			description:
				'Work out your IPF GL points for classic or equipped powerlifting and bench press, from sex, bodyweight and total. Published IPF coefficients, kg and lb.',
			ldDescription:
				'An IPF GL calculator that scores a powerlifting or bench press result by sex, bodyweight and equipment with the IPF’s published coefficients.',
			eyebrow: 'IPF GL calculator',
			claim: ['The IPF’s own score.', 'For your total.'],
			lead: 'Enter your bodyweight and total, and pick classic or equipped. IPF GL is <strong>the formula the IPF ranks its best lifters by</strong>, for the full meet or bench press alone.',
			scale: {
				title: ['Four formulas', 'in one name.'],
				intro:
					'IPF GL has separate coefficients for men and women, classic and equipped, and the full meet or bench press only, so each result is compared with lifters who competed the same way.',
				steps: [
					{
						tag: 'Classic or equipped',
						title: 'Match how you lifted.',
						text: 'Classic is raw: knee sleeves, a belt and wrist wraps. Equipped means supportive suits and bench shirts, which add weight to the bar, so they have their own coefficients.'
					},
					{
						tag: 'Scale',
						title: 'Around 100 at the top.',
						text: 'Points are on a scale of about 100. The best results at IPF world championships land near 100 or a little above it.'
					},
					{
						tag: 'History',
						title: 'In use since 2020.',
						text: 'The IPF dropped Wilks after 2018, used IPF Points for a year, and has scored best lifters with IPF GL since 2020.'
					}
				]
			},
			source: {
				title: 'Where the numbers come from.',
				intro:
					'IPF GL divides 100 by a curve in your bodyweight, x, in kg, and multiplies the result by your total in kg. Pounds are converted first. A, B and C depend on sex, equipment and event.',
				expressions: ['IPF GL = total × 100 ÷ (A − B × e^(−C × x))'],
				caveat:
					'The IPF doesn’t score lifters under 35 kg, so the calculator gives 0 there. There is no upper limit.',
				refs: [
					'International Powerlifting Federation. <em>IPF GL Coefficients.</em> 2020.',
					'OpenPowerlifting. <em>Coefficients: IPF GL (Goodlift).</em> openpowerlifting.org, checked against results from the 2019 IPF world championships.'
				]
			},
			questions: [
				{
					q: 'What are IPF GL points?',
					a: 'The IPF’s formula for comparing lifters across bodyweights, used to pick best lifters since 2020. Your total is scaled by coefficients for your sex, equipment and event, onto a scale where world-class results land near 100.'
				},
				{
					q: 'What does GL stand for?',
					a: 'Goodlift. The IPF publishes the formula as IPF GL, and you will also see it called Goodlift points or GL points.'
				},
				{
					q: 'Should I pick classic or equipped?',
					a: 'Classic if you lifted raw, with at most knee sleeves, a belt and wrist wraps. Equipped if you wore a squat suit, deadlift suit or bench shirt.'
				},
				{
					q: 'Why is my IPF GL score so much lower than my Wilks?',
					a: 'They are on different scales. Wilks and DOTS run to around 500 and beyond, IPF GL to around 100. Compare IPF GL only with other IPF GL scores.'
				}
			]
		}
	},

	appClose: {
		eyebrow: 'eassy',
		alt: 'eassy on Apple Watch and iPhone: Smart Progression suggests adding 5 lb to a barbell bent over row because the target was hit last time.'
	}
};

export type Messages = typeof en;

export default en;
