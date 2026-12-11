/**
 * The Exercise library copy in French, translated from en-exercises.ts
 * (docs/translation.md). Part of `fr`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Exercices',
		title: 'Bibliothèque d’exercices : comment faire chaque exercice — eassy',
		description:
			'Comment faire les exercices de musculation les plus courants : l’exécution pas à pas, les muscles sollicités, les points techniques et les erreurs fréquentes, tirés de la bibliothèque d’exercices de l’app eassy.',
		heading: 'La bibliothèque d’exercices.',
		lead: 'Comment faire chaque exercice, les muscles qu’il sollicite et les erreurs à éviter. Les mêmes exercices que tu enregistres dans eassy.'
	},
	meta: {
		title: '{name} : exécution et muscles sollicités — eassy',
		description:
			'{name} : l’exécution pas à pas, les muscles sollicités, les points techniques et les erreurs fréquentes, tirés de la bibliothèque d’exercices de l’app eassy.'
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
			title: '{title} : comment faire chacun — eassy',
			description:
				'{title} tirés de la bibliothèque d’exercices d’eassy, les plus populaires d’abord : l’exécution, les muscles sollicités et les erreurs à éviter.'
		},
		lead: 'Les exercices qui sollicitent le plus ce muscle, les plus populaires d’abord. Pour chacun : l’exécution, les muscles sollicités et les erreurs à éviter.',
		more: 'Plus d’exercices pour ce muscle',
		/** Each Muscle hub's heading, by the app's muscle name. */
		titles: {
			Chest: 'Exercices pour la poitrine',
			Shoulders: 'Exercices pour les épaules',
			Biceps: 'Exercices pour les biceps',
			Triceps: 'Exercices pour les triceps',
			Forearms: 'Exercices pour les avant-bras',
			Lats: 'Exercices pour les dorsaux',
			Traps: 'Exercices pour les trapèzes',
			'Lower Back': 'Exercices pour le bas du dos',
			Abs: 'Exercices pour les abdominaux',
			Obliques: 'Exercices pour les obliques',
			Glutes: 'Exercices pour les fessiers',
			Quads: 'Exercices pour les quadriceps',
			Hamstrings: 'Exercices pour les ischio-jambiers',
			Adductors: 'Exercices pour les adducteurs',
			Abductors: 'Exercices pour les abducteurs',
			'Hip Flexors': 'Exercices pour les fléchisseurs de la hanche',
			Calves: 'Exercices pour les mollets'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'Par matériel',
		lead: 'Les exercices à faire avec ce matériel, les plus populaires d’abord. Pour chacun : l’exécution, les muscles sollicités et les erreurs à éviter.',
		more: 'Plus d’exercices avec ce matériel',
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
			'suspension-trainer': 'Exercices avec sangles de suspension',
			'ez-bar': 'Exercices à la barre EZ',
			'stability-ball': 'Exercices avec ballon de stabilité',
			'medicine-ball': 'Exercices au ballon médicinal',
			plates: 'Exercices avec disques'
		}
	},
	similar: 'Exercices similaires',
	oneRepMax: 'Calcule ton 1RM',
	/** On a 1RM Lift variant, the link to its Exercise page. */
	form: 'Exécution : technique, muscles sollicités et erreurs fréquentes',
	all: 'Tous les exercices'
};
