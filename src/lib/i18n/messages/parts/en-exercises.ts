/**
 * The copy of the Exercise library (docs/seo-sitemap.md, Phase 2): the
 * /exercises/ hub and the Exercise pages, in English. Part of `en`, as
 * `exercises`. Exercise names, steps and tips are the app's, in
 * $lib/server/exercises.ts; `{name}` is an exercise's name.
 */
export default {
	hub: {
		crumb: 'Exercises',
		title: 'Exercise library: how to do each exercise — eassy',
		description:
			'How to do the gym’s most common exercises: step-by-step form, the muscles each one works, form cues and common mistakes, from the exercise library in the eassy app.',
		heading: 'The exercise library.',
		lead: 'How to do each exercise, the muscles it works and the mistakes to avoid. The same exercises you log in eassy.'
	},
	meta: {
		title: '{name}: how to do it and muscles worked — eassy',
		description:
			'How to do the {name}: step-by-step form, the muscles it works, form cues and common mistakes, from the exercise library in the eassy app.'
	},
	alt: '{name}',
	facts: {
		muscle: 'Main muscle',
		equipment: 'Equipment',
		bodyweight: 'None, bodyweight',
		difficulty: 'Level',
		reps: 'Reps per set',
		rest: 'Rest between sets'
	},
	difficulty: {
		Beginner: 'Beginner',
		Intermediate: 'Intermediate',
		Advanced: 'Advanced',
		Expert: 'Expert'
	},
	seconds: '{min}–{max} s',
	minutes: '{min}–{max} min',
	muscles: 'Muscles worked',
	musclesLead: 'How hard each muscle works, out of 10.',
	how: 'How to do it',
	cues: 'Form cues',
	mistakes: 'Common mistakes',
	breathing: 'Breathing',
	safety: 'Safety',
	all: 'All exercises'
};
