/**
 * The copy of the Feature landings for the app's headline features
 * (GLOSSARY.md: Feature landing), in English. Part of `en`, as `features`.
 * Drafted by Claude for the owner to edit. Levels, zones and their wording
 * follow the app's own info sheets (sentiff Localizable.xcstrings:
 * readiness.level.*, tlr.zone.*, smartProgression.*), in the site's voice.
 *
 * Per feature: `name` heads its tile and footer link, `link` is the line
 * linking to it from its homepage section, `lead` may carry `<strong>`, and
 * each table row is [name, range, meaning]. `note` is optional.
 */
export default {
	/** The tiles linking the Feature landings to each other. */
	more: 'More from eassy.',
	open: 'Learn more',
	watchSummary: 'Log every set, rest and heart rate from your wrist.',

	readiness: {
		meta: {
			title: 'Training Readiness: a daily recovery score from HRV and sleep — eassy',
			description:
				'Training Readiness turns your sleep, HRV, resting heart rate and recent training load into one daily score, measured against your own 28-day baseline. Free on iPhone and Apple Watch.',
			ldDescription:
				'A strength training app for iPhone and Apple Watch with Training Readiness, a daily recovery score from sleep, HRV, resting heart rate and training load.'
		},
		name: 'Training Readiness',
		link: 'More about Training Readiness',
		summary: 'One daily score from sleep, HRV, resting heart rate and training load.',
		eyebrow: 'Training Readiness',
		title: 'Know how recovered you are before the first set.',
		lead: 'Each morning eassy reads your sleep, HRV and resting heart rate from Apple Health, weighs what your recent workouts asked of you, and <strong>turns it into one score from 0 to 100%</strong>.',
		points: [
			{
				title: 'Four signals, one score.',
				body: 'Sleep, heart rate variability, resting heart rate and training load are each scored on their own, then combined into the number you see.'
			},
			{
				title: 'Measured against you.',
				body: 'Each signal is compared with your own last 28 days, not a population average. A normal day for you reads as normal.'
			},
			{
				title: 'One real problem counts.',
				body: 'A short night or a much heavier week pulls the score down even when everything else looks fine. It isn’t averaged away.'
			},
			{
				title: 'It changes the plan.',
				body: 'On a Moderate day Smart Progression suggests only the smallest step up. On a Low or Poor day it holds your targets.'
			},
			{
				title: 'No made-up numbers.',
				body: 'Until there’s enough history to compare against, eassy says it’s building your baseline instead of showing a score.'
			}
		],
		table: {
			title: 'Five levels.',
			intro: 'The level sets the tone for the day. It’s a guide, not a rule: you can start any workout.',
			columns: ['Level', 'Score', 'What it means'],
			rows: [
				['Prime', 'above 95%', 'Recovery is exceptionally strong. A good day for a demanding session or a new best.'],
				['High', '75% to 94%', 'Well recovered and ready for your planned session, including moderate or high-intensity work.'],
				['Moderate', '50% to 74%', 'You can train, but stay within your usual workload and favour controlled, high-quality work.'],
				['Low', '25% to 49%', 'Recovery is lagging. Keep today light: mobility, easy aerobic work, technique or active recovery.'],
				['Poor', 'below 25%', 'Fatigue is high. Rest or very light movement is the better choice today.']
			]
		},
		note: 'Training Readiness is guidance, not a diagnosis. It needs Apple Health access and works best with Apple Watch. Your sleep, HRV and heart rate data never leave your iPhone.',
		faq: [
			{
				q: 'What is a good Training Readiness score?',
				a: 'High and Prime, from 75% up, mean you’re well recovered. Moderate is an ordinary training day. Low and Poor, under 50%, are days to keep light.'
			},
			{
				q: 'Do I need an Apple Watch?',
				a: 'It works best with one. HRV and resting heart rate come from Apple Health, and Apple Watch is what records them through the night. Without them, eassy still logs and plans your training.'
			},
			{
				q: 'When do I get my first score?',
				a: 'Once eassy has enough of your history to compare against. Until then it shows that it’s building your baseline. The more nights and workouts Apple Health already holds, the sooner that is.'
			},
			{
				q: 'Is my health data shared?',
				a: 'No. Sleep, HRV and heart rate are read on your iPhone and never leave it. There’s no account and no copy on a server.'
			},
			{
				q: 'How is it different from Training Balance?',
				a: 'Training Readiness is about today: how recovered you are. Training Balance is about the trend: how your last week of training compares with the six before it.'
			}
		]
	},

	progression: {
		meta: {
			title: 'Progressive overload app: Smart Progression — eassy',
			description:
				'Smart Progression suggests small increases in weight or reps when you’ve earned them, from what you actually lifted. Five levels, and it holds after a break or on a low-readiness day. Free on iPhone and Apple Watch.',
			ldDescription:
				'A strength training app for iPhone and Apple Watch with Smart Progression, which applies progressive overload by setting your next weights and reps from your logged workouts.'
		},
		name: 'Smart Progression',
		link: 'More about Smart Progression',
		summary: 'Your next weight or rep, set from what you actually lifted.',
		eyebrow: 'Smart Progression',
		title: 'Progressive overload, worked out for you.',
		lead: 'Getting stronger means doing a little more over time. <strong>Smart Progression sets your next weights and reps from what you actually lifted</strong>, so every workout starts with a target you’ve earned.',
		points: [
			{
				title: 'It learns first.',
				body: 'For your first five workouts logged in eassy it only watches. Workouts imported from Apple Health don’t count toward the five.'
			},
			{
				title: 'Ready when you start.',
				body: 'Start a workout from a template and the first set already shows the new target. A small ▲ chip marks what changed, and a tap explains why.'
			},
			{
				title: 'Each lift at its own pace.',
				body: 'Heavy compound lifts move slower and need the target hit. Isolation exercises take a softer step, dumbbell compounds build reps before weight, and mobility work isn’t progressed at all.'
			},
			{
				title: 'It knows when to hold.',
				body: 'After a break of several weeks it keeps your last target instead of assuming you got stronger. On a Moderate readiness day it takes the smallest step; on a Low or Poor day it holds.'
			},
			{
				title: 'You always decide.',
				body: 'Any suggestion can be changed right on the set before you lift.'
			}
		],
		table: {
			title: 'Five levels.',
			intro: 'Choose how hard to push in Training Profile. Standard is the default.',
			columns: ['Level', 'Every 2 weeks', 'Best for'],
			rows: [
				['None', '0%', 'No automatic progression. Weights and reps stay where you set them, for technique work or a maintenance phase.'],
				['Low', '+2%', 'Gentle, gradual progression. A safe pick for beginners or anyone returning after a break.'],
				['Standard', '+5%', 'Balanced progression for most goals, from strength to muscle to general fitness, without overdoing it.'],
				['High', '+8%', 'Faster, more demanding progression for experienced lifters chasing quicker gains.'],
				['Extreme', '+10%', 'Aggressive progression for experienced lifters with advanced goals who can handle high strain.']
			]
		},
		note: '',
		faq: [
			{
				q: 'What is progressive overload?',
				a: 'Asking a little more of your muscles over time, by adding weight, reps or sets, so they keep adapting. Smart Progression does the bookkeeping: it looks at what you lifted last time and sets the next step.'
			},
			{
				q: 'How much does it add?',
				a: 'On Standard, about 5% every two weeks on average. Heavy compound lifts move slower than isolation exercises, and dumbbell lifts add reps before weight.'
			},
			{
				q: 'Why didn’t my weight go up?',
				a: 'Smart Progression only steps up when you hit your target last time. It also holds after a break of several weeks, on a low-readiness day, and during your first five workouts while it learns.'
			},
			{
				q: 'Can I turn it off?',
				a: 'Yes. Set Smart Progression to None in Training Profile and your weights and reps stay exactly where you set them.'
			},
			{
				q: 'Is it free?',
				a: 'Yes. Every level is free, for everyone.'
			}
		]
	},

	balance: {
		meta: {
			title: 'Training Balance: your acute:chronic workload ratio — eassy',
			description:
				'Training Balance compares your last 7 days of training load with your last 42, the acute:chronic workload ratio, and shows whether you’re Optimal, Detraining or at higher risk. Free on iPhone and Apple Watch.',
			ldDescription:
				'A strength training app for iPhone and Apple Watch with Training Balance, which tracks the acute:chronic workload ratio of your training load.'
		},
		name: 'Training Balance',
		link: 'More about Training Balance',
		summary: 'Your last week of training against the six weeks before it.',
		eyebrow: 'Training Balance',
		title: 'Ramp up at a pace your body can take.',
		lead: 'Training Balance compares your training load over the last week with the load your body has adapted to over the last six. <strong>The ratio shows whether you’re building, holding or overreaching</strong>.',
		points: [
			{
				title: 'Acute against chronic.',
				body: 'Your acute load is a 7-day average and your chronic load a 42-day one, recent days counting more. Training Balance is the first divided by the second.'
			},
			{
				title: 'Effort, for lifting.',
				body: 'A strength workout’s load is its minutes times the effort you rate after it. Heart rate barely rises while you lift, so it would make a hard session look easy.'
			},
			{
				title: 'Heart rate, for cardio.',
				body: 'Runs, rides and other cardio are scored by the minutes you spent in each of your heart-rate zones, read from Apple Health.'
			},
			{
				title: 'The trend, not the day.',
				body: 'One high value can be a hard block on purpose; several in a row deserve attention. The chart covers 7 days, 4 weeks or 6 months.'
			},
			{
				title: 'Honest from day one.',
				body: 'While the 42-day baseline fills in, eassy shows the value but marks it as developing, and shows No Data rather than a made-up 0.00.'
			}
		],
		table: {
			title: 'Four zones.',
			intro: 'TL Ratio = ATL / CTL: acute training load over chronic training load. Where it lands sets the zone.',
			columns: ['Zone', 'Ratio', 'What it means'],
			rows: [
				['High Risk', 'above 1.50', 'Your recent load is well above your base. It can be a hard block on purpose, but keeping it up without recovery raises the risk of overreaching.'],
				['Medium Risk', '1.30 to 1.50', 'You’re training above your usual range. A short overload can help; watch your recovery and don’t stay here for days on end.'],
				['Optimal', '0.80 to 1.30', 'The sweet spot: a solid balance of stress and recovery that supports progress.'],
				['Detraining', 'below 0.80', 'Your recent load is below your base. Fine while you recover, but a long stretch here slowly costs fitness.']
			]
		},
		note: 'Training Balance describes your workload; it doesn’t predict injury. It needs Apple Health access to read your workouts and heart rate, which never leave your iPhone.',
		faq: [
			{
				q: 'What is the acute:chronic workload ratio?',
				a: 'Your recent training load divided by your longer-term load. In eassy the acute load is a 7-day average and the chronic load a 42-day one. Between 0.80 and 1.30 you’re training at a pace your body is used to.'
			},
			{
				q: 'What is a good Training Balance?',
				a: 'Between 0.80 and 1.30, the Optimal zone. Above 1.30 you’re ramping up faster than usual; below 0.80 you’re doing less than your body has adapted to.'
			},
			{
				q: 'How is load worked out for weightlifting?',
				a: 'The workout’s minutes times the session effort you rate after it. A workout without an effort rating still counts, with a middle value in its place.'
			},
			{
				q: 'How long until it’s accurate?',
				a: 'The chronic average covers 42 days, so the picture settles over about six weeks. Until then eassy marks the baseline as developing.'
			},
			{
				q: 'How is it different from Training Readiness?',
				a: 'Training Balance is about your workload over weeks. Training Readiness is about today: how recovered you are, from your sleep, HRV, resting heart rate and that same load.'
			}
		]
	}
};
