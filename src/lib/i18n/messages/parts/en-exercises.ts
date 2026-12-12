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
		descriptions: [
			'How to do the gym’s most common exercises: step-by-step form, the muscles each one works, form cues and common mistakes, from the exercise library in the eassy app.',
			'How to do the gym’s most common exercises: step-by-step form, the muscles each one works, form cues and common mistakes.',
			'How to do the gym’s most common exercises: step-by-step form, the muscles each one works and common mistakes.',
		],
		heading: 'Every exercise. Chest. Back. Legs. Shoulders.',
		lead: 'How to do each exercise, the muscles it works and the mistakes to avoid. The same exercises you log in eassy.',
		/** A later page of the library: its crumb and title, and the links between pages. */
		page: 'Page {n}',
		pageTitle: 'Exercise library, page {n} — eassy',
		previous: 'Previous exercises',
		next: 'More exercises'
	},
	/** The muscle and equipment filters at the head of the Exercise library and its hubs. */
	filter: {
		muscle: 'Muscle',
		anyMuscle: 'All',
		equipment: 'Equipment',
		anyEquipment: 'All'
	},
	meta: {
		/**
		 * The page title, longest first: the page uses the longest that fits in
		 * 60 characters, else the last. {name} carries the short search name in
		 * brackets when there is one (src/lib/exercises/data/search-names.json).
		 */
		titles: [
			'{name}: how to do it and muscles worked — eassy',
			'{name}: how to do it and muscles worked',
			'{name}: how to do it',
			'{name}'
		],
		descriptions: [
			'How to do the {name}: step-by-step form, the muscles it works, form cues and common mistakes, from the exercise library in the eassy app.',
			'How to do the {name}: step-by-step form, the muscles it works, form cues and common mistakes, in the eassy app.',
			'How to do the {name}: step-by-step form, the muscles it works, form cues and common mistakes.',
			'How to do the {name}: step-by-step form, the muscles it works and common mistakes.',
		]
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
	muscle: {
		/** The /exercises/ hub's list of Muscle hubs. */
		by: 'By muscle',
		meta: {
			titles: [
				'{title}: how to do each one — eassy',
				'{title}: how to do each one',
				'{title}',
			],
			descriptions: [
				'{title} from the eassy exercise library, most popular first: how to do each one, the muscles it works and the mistakes to avoid.',
				'{title}, most popular first: how to do each one, the muscles it works and the mistakes to avoid.',
				'{title}: how to do each one, the muscles it works and the mistakes to avoid.',
			]
		},
		lead: 'The exercises that work this muscle hardest, most popular first. Each one shows how to do it, the muscles it works and the mistakes to avoid.',
		more: 'More exercises for this muscle',
		/** Each Muscle hub's heading, by the app's muscle name. */
		titles: {
			Chest: 'Chest exercises',
			Shoulders: 'Shoulder exercises',
			Biceps: 'Biceps exercises',
			Triceps: 'Triceps exercises',
			Forearms: 'Forearm exercises',
			Lats: 'Lat exercises',
			Traps: 'Trap exercises',
			'Lower Back': 'Lower back exercises',
			Abs: 'Ab exercises',
			Obliques: 'Oblique exercises',
			Glutes: 'Glute exercises',
			Quads: 'Quad exercises',
			Hamstrings: 'Hamstring exercises',
			Adductors: 'Adductor exercises',
			Abductors: 'Abductor exercises',
			'Hip Flexors': 'Hip flexor exercises',
			Calves: 'Calf exercises',
			'Tibialis Anterior': 'Tibialis exercises'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'By equipment',
		lead: 'The exercises you can do with this equipment, most popular first. Each one shows how to do it, the muscles it works and the mistakes to avoid.',
		more: 'More exercises with this equipment',
		/** Each group's short name, for the equipment filter. */
		names: {
			dumbbell: 'Dumbbells',
			barbell: 'Barbell',
			kettlebell: 'Kettlebell',
			cable: 'Cable',
			machine: 'Machines',
			'smith-machine': 'Smith machine',
			bands: 'Resistance bands',
			bodyweight: 'Bodyweight',
			'suspension-trainer': 'Suspension trainer',
			'ez-bar': 'EZ bar',
			'stability-ball': 'Stability ball',
			'medicine-ball': 'Medicine ball',
			plates: 'Weight plates'
		},
		/** Each Equipment hub's heading, by group ($lib/exercises/equipment.ts). */
		titles: {
			dumbbell: 'Dumbbell exercises',
			barbell: 'Barbell exercises',
			kettlebell: 'Kettlebell exercises',
			cable: 'Cable exercises',
			machine: 'Machine exercises',
			'smith-machine': 'Smith machine exercises',
			bands: 'Resistance band exercises',
			bodyweight: 'Bodyweight exercises',
			'suspension-trainer': 'Suspension trainer exercises',
			'ez-bar': 'EZ bar exercises',
			'stability-ball': 'Stability ball exercises',
			'medicine-ball': 'Medicine ball exercises',
			plates: 'Weight plate exercises'
		}
	},
	similar: 'Similar exercises',
	oneRepMax: 'Work out your one rep max',
	/** On a 1RM Lift variant, the link to its Exercise page. */
	form: 'How to do it: form, muscles worked and common mistakes',
	/**
	 * The questions on every Exercise page, filled from its data: `{name}`,
	 * `{main}` and `{n}` (its main muscle and how hard, out of 10), `{others}`,
	 * `{reps}`, `{rest}` and `{list}` (equipment), and an answer per level.
	 */
	faq: {
		muscleQ: 'What muscles does the {name} work?',
		muscleA: 'Main muscle: {main} ({n}/10). Also worked: {others}.',
		muscleOnly: 'Main muscle: {main} ({n}/10).',
		setsQ: 'How many sets and reps should I do?',
		setsA: 'eassy’s exercise library suggests {reps} reps per set and {rest} of rest between sets.',
		repsOnly: 'eassy’s exercise library suggests {reps} reps per set.',
		equipQ: 'What equipment do I need?',
		equipA: 'You need: {list}.',
		equipNone: 'None: it’s a bodyweight exercise.',
		levelQ: 'Is the {name} good for beginners?',
		mistakesQ: 'What are the most common mistakes?',
		level: {
			Beginner: 'Yes. eassy’s exercise library rates it a beginner exercise.',
			Intermediate: 'It’s rated intermediate. If you’re new, learn the movement with a light weight first.',
			Advanced: 'It’s rated advanced. Build a base with simpler variations before you load it heavily.',
			Expert: 'It’s rated expert, for lifters with solid technique.'
		}
	},
	/**
	 * The alternatives pages: `{name}` is the exercise, `{muscle}` its main
	 * muscle, `{first}`, `{rest}` and `{list}` swaps, each wrapped in `quote`.
	 */
	swaps: {
		quote: ['', ''],
		heading: 'Alternatives to the {name}',
		metaTitles: [
			'{name} alternatives: exercises that work the same muscles — eassy',
			'{name} alternatives: exercises that work the same muscles',
			'{name} alternatives',
		],
		metaDescs: [
			'Alternatives to the {name} that work the same muscles, the closest first: with dumbbells, cables, machines or no equipment, from eassy’s exercise library.',
			'Alternatives to the {name} that work the same muscles, the closest first: with dumbbells, cables, machines or no equipment.',
			'Alternatives to the {name} that work the same muscles, the closest first, in the eassy app.',
			'Alternatives to the {name} that work the same muscles, the closest first.',
		],
		lead: 'Machine taken, a sore joint or just after variety? These exercises from eassy’s library work the same main muscle as the {name} ({muscle}) and most of the muscles around it, the closest match first.',
		match: '{n}% muscle match',
		how: 'How they’re picked: how much of the muscles and effort each one shares with the {name} in eassy’s library, with no more than three of any kind of equipment.',
		back: 'How to do the {name}',
		link: 'Alternatives to the {name}',
		bestQ: 'What is the best alternative to the {name}?',
		bestA: 'The closest match in eassy’s library is the {first}, then the {rest}.',
		homeQ: 'What can I do instead of the {name} without equipment?',
		homeA: 'Try the {list}: they need no equipment, or just a resistance band.',
		dbQ: 'Is there a dumbbell alternative to the {name}?',
		dbA: 'Yes: the {list}.',
	},
	/**
	 * The muscle × equipment hubs: `title` puts a Muscle hub title
	 * (`{muscle}`) with a piece of equipment (`{equipment}`, from `with`).
	 */
	combo: {
		title: '{equipment} {muscle}',
		lead: 'The exercises in eassy’s library for this muscle with this equipment, most popular first. Each one shows how to do it, the muscles it works and the mistakes to avoid.',
		with: {
			dumbbell: 'Dumbbell',
			barbell: 'Barbell',
			kettlebell: 'Kettlebell',
			cable: 'Cable',
			machine: 'Machine',
			'smith-machine': 'Smith machine',
			bands: 'Resistance band',
			bodyweight: 'Bodyweight',
			'suspension-trainer': 'Suspension trainer',
			'ez-bar': 'EZ bar',
			'stability-ball': 'Stability ball',
			'medicine-ball': 'Medicine ball',
			plates: 'Weight plate'
		}
	},
	/** Questions on the hubs, filled from their lists: `{title}` is the hub's, lowercased mid-sentence. */
	hubFaq: {
		bestQ: 'What are the best {title}?',
		bestA: 'The most popular in eassy’s exercise library are the {list}.',
		beginnerQ: 'Which of them suit beginners?',
		beginnerA: 'Start with the {list}: eassy’s library rates them beginner level.'
	},
	all: 'All exercises'
};
