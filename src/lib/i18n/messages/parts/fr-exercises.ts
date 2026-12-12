/**
 * The Exercise library copy in French, translated from en-exercises.ts
 * (docs/translation.md). Part of `fr`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Exercices',
		title: 'Bibliothèque d’exercices : comment faire chaque exercice — eassy',
		descriptions: [
			'Comment faire les exercices de musculation les plus courants : l’exécution pas à pas, les muscles sollicités, les points techniques et les erreurs fréquentes, tirés de la bibliothèque d’exercices de l’app eassy.',
			'Comment faire les exercices de musculation les plus courants : l’exécution pas à pas, les muscles sollicités, les points techniques et les erreurs fréquentes.',
			'Comment faire les exercices de musculation les plus courants : l’exécution pas à pas, les muscles sollicités et les erreurs fréquentes.',
		],
		heading: 'Tous les exercices. Pectoraux. Dos. Jambes. Épaules.',
		lead: 'Comment faire chaque exercice, les muscles qu’il sollicite et les erreurs à éviter. Les mêmes exercices que tu enregistres dans eassy.',
		/** A later page of the library: its crumb and title, and the links between pages. */
		page: 'Page {n}',
		pageTitle: 'Bibliothèque d’exercices, page {n} — eassy',
		previous: 'Exercices précédents',
		next: 'Plus d’exercices'
	},
	/** The muscle and equipment filters at the head of the Exercise library and its hubs. */
	filter: {
		muscle: 'Muscle',
		anyMuscle: 'Tous',
		equipment: 'Matériel',
		anyEquipment: 'Tout'
	},
	meta: {
		titles: [
			'{name} : exécution et muscles sollicités — eassy',
			'{name} : exécution et muscles sollicités',
			'{name} : exécution',
			'{name}'
		],
		descriptions: [
			'{name} : l’exécution pas à pas, les muscles sollicités, les points techniques et les erreurs fréquentes, tirés de la bibliothèque d’exercices de l’app eassy.',
			'{name} : l’exécution pas à pas, les muscles sollicités, les points techniques et les erreurs fréquentes, dans l’app eassy.',
			'{name} : l’exécution pas à pas, les muscles sollicités, les points techniques et les erreurs fréquentes.',
			'{name} : l’exécution pas à pas, les muscles sollicités et les erreurs fréquentes.',
		]
	},
	alt: '{name}',
	facts: {
		muscle: 'Muscle principal',
		equipment: 'Matériel',
		bodyweight: 'Aucun, au poids du corps',
		difficulty: 'Niveau',
		reps: 'Répétitions par série',
		rest: 'Repos entre les séries'
	},
	difficulty: {
		Beginner: 'Débutant',
		Intermediate: 'Intermédiaire',
		Advanced: 'Avancé',
		Expert: 'Expert'
	},
	seconds: '{min} à {max} s',
	minutes: '{min} à {max} min',
	muscles: 'Muscles sollicités',
	musclesLead: 'L’intensité du travail de chaque muscle, sur 10.',
	how: 'Exécution',
	cues: 'Points techniques',
	mistakes: 'Erreurs fréquentes',
	breathing: 'Respiration',
	safety: 'Sécurité',
	muscle: {
		/** The /exercises/ hub's list of Muscle hubs. */
		by: 'Par muscle',
		meta: {
			titles: [
				'{title} : comment faire chacun — eassy',
				'{title} : comment faire chacun',
				'{title}',
			],
			descriptions: [
				'{title} tirés de la bibliothèque d’exercices d’eassy, les plus populaires d’abord : l’exécution, les muscles sollicités et les erreurs à éviter.',
				'{title}, les plus populaires d’abord : l’exécution, les muscles sollicités et les erreurs à éviter.',
				'{title} : l’exécution, les muscles sollicités et les erreurs à éviter.',
			]
		},
		lead: 'Les exercices qui sollicitent le plus ce muscle, les plus populaires d’abord. Pour chacun : l’exécution, les muscles sollicités et les erreurs à éviter.',
		more: 'Plus d’exercices pour ce muscle',
		/** Each Muscle hub's heading, by the app's muscle name. */
		titles: {
			Chest: 'Exercices pour les pectoraux',
			Shoulders: 'Exercices pour les épaules',
			Biceps: 'Exercices pour les biceps',
			Triceps: 'Exercices pour les triceps',
			Forearms: 'Exercices pour les avant-bras',
			Lats: 'Exercices pour le dos (grand dorsal)',
			Traps: 'Exercices pour les trapèzes',
			'Lower Back': 'Exercices pour les lombaires',
			Abs: 'Exercices pour les abdos',
			Obliques: 'Exercices pour les obliques',
			Glutes: 'Exercices pour les fessiers',
			Quads: 'Exercices pour les quadriceps',
			Hamstrings: 'Exercices pour les ischio-jambiers',
			Adductors: 'Exercices pour les adducteurs',
			Abductors: 'Exercices pour les abducteurs',
			'Hip Flexors': 'Exercices pour le psoas et les fléchisseurs de la hanche',
			Calves: 'Exercices pour les mollets',
			'Tibialis Anterior': 'Exercices pour le tibial antérieur'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'Par matériel',
		lead: 'Les exercices à faire avec ce matériel, les plus populaires d’abord. Pour chacun : l’exécution, les muscles sollicités et les erreurs à éviter.',
		more: 'Plus d’exercices avec ce matériel',
		/** Each group's short name, for the equipment filter. */
		names: {
			dumbbell: 'Haltères',
			barbell: 'Barre',
			kettlebell: 'Kettlebell',
			cable: 'Poulie',
			machine: 'Machines',
			'smith-machine': 'Machine Smith',
			bands: 'Élastiques',
			bodyweight: 'Poids du corps',
			'suspension-trainer': 'TRX',
			'ez-bar': 'Barre EZ',
			'stability-ball': 'Swiss ball',
			'medicine-ball': 'Médecine-ball',
			plates: 'Disques'
		},
		/** Each Equipment hub's heading, by group ($lib/exercises/equipment.ts). */
		titles: {
			dumbbell: 'Exercices aux haltères',
			barbell: 'Exercices à la barre',
			kettlebell: 'Exercices au kettlebell',
			cable: 'Exercices à la poulie',
			machine: 'Exercices sur machine',
			'smith-machine': 'Exercices à la machine Smith',
			bands: 'Exercices avec élastique',
			bodyweight: 'Exercices au poids du corps',
			'suspension-trainer': 'Exercices au TRX',
			'ez-bar': 'Exercices à la barre EZ',
			'stability-ball': 'Exercices au swiss ball',
			'medicine-ball': 'Exercices au médecine-ball',
			plates: 'Exercices avec disques'
		}
	},
	similar: 'Exercices similaires',
	oneRepMax: 'Calcule ton 1RM',
	/** On a 1RM Lift variant, the link to its Exercise page. */
	form: 'Exécution : technique, muscles sollicités et erreurs fréquentes',
	/**
	 * The questions on every Exercise page, filled from its data: `{name}`,
	 * `{main}` and `{n}` (its main muscle and how hard, out of 10), `{others}`,
	 * `{reps}`, `{rest}` and `{list}` (equipment), and an answer per level.
	 */
	faq: {
		muscleQ: 'Quels muscles l’exercice « {name} » sollicite-t-il ?',
		muscleA: 'Muscle principal : {main} ({n}/10). Sollicite aussi : {others}.',
		muscleOnly: 'Muscle principal : {main} ({n}/10).',
		setsQ: 'Combien de séries et de répétitions faire ?',
		setsA: 'La bibliothèque d’exercices d’eassy conseille {reps} répétitions par série et {rest} de repos entre les séries.',
		repsOnly: 'La bibliothèque d’exercices d’eassy conseille {reps} répétitions par série.',
		equipQ: 'De quel matériel ai-je besoin ?',
		equipA: 'Il te faut : {list}.',
		equipNone: 'Aucun : c’est un exercice au poids du corps.',
		levelQ: 'L’exercice « {name} » convient-il aux débutants ?',
		mistakesQ: 'Quelles sont les erreurs les plus fréquentes ?',
		level: {
			Beginner: 'Oui. Dans la bibliothèque d’exercices d’eassy, c’est un exercice de niveau débutant.',
			Intermediate: 'C’est un exercice de niveau intermédiaire. Si tu débutes, apprends d’abord le mouvement avec une charge légère.',
			Advanced: 'C’est un exercice de niveau avancé. Commence par des variantes plus simples avant de charger lourd.',
			Expert: 'C’est un exercice de niveau expert, pour les pratiquants à la technique solide.'
		}
	},
	/**
	 * The alternatives pages: `{name}` is the exercise, `{muscle}` its main
	 * muscle, `{first}`, `{rest}` and `{list}` swaps, each wrapped in `quote`.
	 */
	swaps: {
		quote: ['« ', ' »'],
		heading: 'Alternatives à « {name} »',
		metaTitles: [
			'Alternatives à « {name} » : exercices pour les mêmes muscles — eassy',
			'Alternatives à « {name} » : exercices pour les mêmes muscles',
			'Alternatives à « {name} »',
		],
		metaDescs: [
			'Des alternatives à « {name} » qui sollicitent les mêmes muscles, les plus proches d’abord : aux haltères, à la poulie, sur machine ou sans matériel, tirées de la bibliothèque d’exercices d’eassy.',
			'Des alternatives à « {name} » qui sollicitent les mêmes muscles, les plus proches d’abord : aux haltères, à la poulie, sur machine ou sans matériel.',
			'Des alternatives à « {name} » qui sollicitent les mêmes muscles, les plus proches d’abord, dans l’app eassy.',
			'Des alternatives à « {name} » qui sollicitent les mêmes muscles, les plus proches d’abord.',
		],
		lead: 'Machine occupée, articulation sensible ou envie de varier ? Ces exercices de la bibliothèque d’eassy sollicitent le même muscle principal que « {name} » ({muscle}) et la plupart des muscles autour, les plus proches d’abord.',
		match: 'Muscles en commun : {n} %',
		how: 'Comment on les choisit : selon la part de muscles et d’effort en commun avec « {name} » dans la bibliothèque d’eassy, avec au plus trois exercices par type de matériel.',
		back: 'Comment faire « {name} »',
		link: 'Alternatives à « {name} »',
		bestQ: 'Quelle est la meilleure alternative à « {name} » ?',
		bestA: 'Le plus proche dans la bibliothèque d’eassy est {first}, puis {rest}.',
		homeQ: 'Que faire à la place de « {name} » sans matériel ?',
		homeA: 'Essaie {list} : pas besoin de matériel, ou juste d’un élastique.',
		dbQ: 'Existe-t-il une alternative aux haltères à « {name} » ?',
		dbA: 'Oui : {list}.',
	},
	/**
	 * The muscle × equipment hubs: `title` puts a Muscle hub title
	 * (`{muscle}`) with a piece of equipment (`{equipment}`, from `with`).
	 */
	combo: {
		title: '{muscle} {equipment}',
		lead: 'Les exercices de la bibliothèque d’eassy pour ce muscle avec ce matériel, les plus populaires d’abord. Pour chacun : l’exécution, les muscles sollicités et les erreurs à éviter.',
		with: {
			dumbbell: 'aux haltères',
			barbell: 'à la barre',
			kettlebell: 'au kettlebell',
			cable: 'à la poulie',
			machine: 'sur machine',
			'smith-machine': 'à la machine Smith',
			bands: 'avec élastique',
			bodyweight: 'sans matériel',
			'suspension-trainer': 'au TRX',
			'ez-bar': 'à la barre EZ',
			'stability-ball': 'au swiss ball',
			'medicine-ball': 'au médecine-ball',
			plates: 'avec disques'
		}
	},
	/** Questions on the hubs, filled from their lists: `{title}` is the hub's, lowercased mid-sentence. */
	hubFaq: {
		bestQ: 'Quels sont les meilleurs {title} ?',
		bestA: 'Les plus populaires dans la bibliothèque d’exercices d’eassy sont {list}.',
		beginnerQ: 'Lesquels conviennent aux débutants ?',
		beginnerA: 'Commence par {list} : la bibliothèque d’eassy les classe au niveau débutant.'
	},
	all: 'Tous les exercices'
};
