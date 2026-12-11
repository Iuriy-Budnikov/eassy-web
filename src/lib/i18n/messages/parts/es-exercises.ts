/**
 * The Exercise library copy in Spanish, translated from en-exercises.ts
 * (docs/translation.md). Part of `es`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Ejercicios',
		title: 'Biblioteca de ejercicios: cómo hacer cada ejercicio — eassy',
		description:
			'Cómo hacer los ejercicios más habituales del gimnasio: la técnica paso a paso, los músculos que trabaja cada uno, claves de técnica y errores frecuentes, de la biblioteca de ejercicios de la app eassy.',
		heading: 'La biblioteca de ejercicios.',
		lead: 'Cómo hacer cada ejercicio, qué músculos trabaja y qué errores evitar. Los mismos ejercicios que registras en eassy.'
	},
	meta: {
		title: '{name}: cómo hacerlo y músculos trabajados — eassy',
		description:
			'Cómo hacer {name}: la técnica paso a paso, los músculos que trabaja, claves de técnica y errores frecuentes, de la biblioteca de ejercicios de la app eassy.'
	},
	alt: '{name}',
	facts: {
		muscle: 'Músculo principal',
		equipment: 'Material',
		bodyweight: 'Ninguno, con tu peso corporal',
		difficulty: 'Nivel',
		reps: 'Repeticiones por serie',
		rest: 'Descanso entre series'
	},
	difficulty: {
		Beginner: 'Principiante',
		Intermediate: 'Intermedio',
		Advanced: 'Avanzado',
		Expert: 'Experto'
	},
	seconds: '{min}–{max} s',
	minutes: '{min}–{max} min',
	muscles: 'Músculos trabajados',
	musclesLead: 'Cuánto trabaja cada músculo, sobre 10.',
	how: 'Cómo hacerlo',
	cues: 'Claves de técnica',
	mistakes: 'Errores frecuentes',
	breathing: 'Respiración',
	safety: 'Seguridad',
	muscle: {
		/** The /exercises/ hub's list of Muscle hubs. */
		by: 'Por músculo',
		meta: {
			title: '{title}: cómo hacer cada uno — eassy',
			description:
				'{title} de la biblioteca de ejercicios de eassy, los más populares primero: cómo hacer cada uno, qué músculos trabaja y qué errores evitar.'
		},
		lead: 'Los ejercicios que más trabajan este músculo, los más populares primero. Cada uno con su técnica, los músculos que trabaja y los errores que evitar.',
		more: 'Más ejercicios para este músculo',
		/** Each Muscle hub's heading, by the app's muscle name. */
		titles: {
			Chest: 'Ejercicios de pecho',
			Shoulders: 'Ejercicios de hombro',
			Biceps: 'Ejercicios de bíceps',
			Triceps: 'Ejercicios de tríceps',
			Forearms: 'Ejercicios de antebrazo',
			Lats: 'Ejercicios de dorsales',
			Traps: 'Ejercicios de trapecio',
			'Lower Back': 'Ejercicios de espalda baja',
			Abs: 'Ejercicios de abdominales',
			Obliques: 'Ejercicios de oblicuos',
			Glutes: 'Ejercicios de glúteos',
			Quads: 'Ejercicios de cuádriceps',
			Hamstrings: 'Ejercicios de isquiotibiales',
			Adductors: 'Ejercicios de aductores',
			Abductors: 'Ejercicios de abductores',
			'Hip Flexors': 'Ejercicios de flexores de cadera',
			Calves: 'Ejercicios de gemelos'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'Por material',
		lead: 'Los ejercicios que puedes hacer con este material, los más populares primero. Cada uno con su técnica, los músculos que trabaja y los errores que evitar.',
		more: 'Más ejercicios con este material',
		/** Each Equipment hub's heading, by group ($lib/exercises/equipment.ts). */
		titles: {
			dumbbell: 'Ejercicios con mancuernas',
			barbell: 'Ejercicios con barra',
			kettlebell: 'Ejercicios con kettlebell',
			cable: 'Ejercicios en polea',
			machine: 'Ejercicios en máquina',
			'smith-machine': 'Ejercicios en máquina Smith',
			bands: 'Ejercicios con bandas elásticas',
			bodyweight: 'Ejercicios con tu peso corporal',
			'suspension-trainer': 'Ejercicios en suspensión',
			'ez-bar': 'Ejercicios con barra EZ',
			'stability-ball': 'Ejercicios con fitball',
			'medicine-ball': 'Ejercicios con balón medicinal',
			plates: 'Ejercicios con discos'
		}
	},
	similar: 'Ejercicios similares',
	oneRepMax: 'Calcula tu 1RM',
	/** On a 1RM Lift variant, the link to its Exercise page. */
	form: 'Cómo hacerlo: técnica, músculos trabajados y errores frecuentes',
	all: 'Todos los ejercicios'
};
