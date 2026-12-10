/**
 * The Apple Watch Feature landing's copy in English (GLOSSARY.md: Feature
 * landing). Part of `en`, as `watch`. Drafted by Claude for the owner to edit.
 * The Hero, Closer look, the last Atmosphere break and the close reuse the
 * homepage's copy; this is what the page says on its own.
 */
export default {
	meta: {
		title: 'Weightlifting app for Apple Watch — eassy',
		description:
			'Log every set from your Apple Watch: weight and reps, a rest timer that starts itself, and your heart rate live. A free strength training app for Apple Watch and iPhone.',
		ldDescription:
			'A weightlifting app for Apple Watch and iPhone: log sets from the wrist, time rest automatically and see your heart rate live, all saved to Apple Health.'
	},
	crumb: 'Apple Watch',
	/** The Hero's headline, in two lines. */
	hero: ['Weightlifting.', 'On Apple Watch.'],
	/** The Hero watch's recording, described. */
	heroAlt:
		'eassy on Apple Watch Ultra: the first set of Barbell Bent Over Row, 8 reps at 140 lb, is logged and the rest timer starts beside a heart rate of 112.',
	wrist: {
		title: 'Made for the wrist.',
		points: [
			{
				eyebrow: 'Sets',
				title: 'One tap per set.',
				body: 'Each set waits with the weight and reps from your template. Turn the Digital Crown to change either, then tap to log it. The watch keeps count even with your iPhone in a locker, and passes everything on once it’s back in range.'
			},
			{
				eyebrow: 'Rest',
				title: 'Rest starts itself.',
				body: 'Log a set and the rest timer starts. A tap on your wrist tells you when it’s up, and another every 30 seconds while you’re still resting. eassy records the rest you actually took, not the one you planned.'
			},
			{
				eyebrow: 'Heart rate',
				title: 'Your pulse, live.',
				body: 'Heart rate and active calories update through the whole workout. It’s saved to Apple Health as a strength training workout and counts toward your Activity rings.'
			}
		]
	},
	faq: [
		{
			q: 'Which Apple Watch do I need?',
			a: 'Any Apple Watch on watchOS 26.4 or later, paired with an iPhone on iOS 26.4 or later.'
		},
		{
			q: 'Do I need my iPhone at the gym?',
			a: 'No. Start the workout on the watch and leave your phone in your bag or locker. The watch records your sets, rest and heart rate, and your iPhone gets them once it’s back in range.'
		},
		{
			q: 'Where do my workouts come from?',
			a: 'You build templates on iPhone, and your favourites and your own templates show up on the watch. Start one on either device and the other follows along.'
		},
		{
			q: 'Does it work with Apple Health?',
			a: 'Yes. Every workout is saved to Apple Health with its heart rate and calories, along with the effort you rate after it.'
		},
		{
			q: 'How much does it cost?',
			a: 'Nothing, on iPhone or Apple Watch. No account either.'
		}
	]
};
