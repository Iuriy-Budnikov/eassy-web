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
	/**
	 * The questions on every Exercise page, filled from its data: `{name}`,
	 * `{main}` and `{n}` (its main muscle and how hard, out of 10), `{others}`,
	 * `{reps}`, `{rest}` and `{list}` (equipment), and an answer per level.
	 */
	faq: {
		muscleQ: '¿Qué músculos trabaja el ejercicio «{name}»?',
		muscleA: 'Músculo principal: {main} ({n}/10). También trabaja: {others}.',
		muscleOnly: 'Músculo principal: {main} ({n}/10).',
		setsQ: '¿Cuántas series y repeticiones debo hacer?',
		setsA: 'La biblioteca de ejercicios de eassy recomienda {reps} repeticiones por serie y {rest} de descanso entre series.',
		repsOnly: 'La biblioteca de ejercicios de eassy recomienda {reps} repeticiones por serie.',
		equipQ: '¿Qué material necesito?',
		equipA: 'Necesitas: {list}.',
		equipNone: 'Ninguno: es un ejercicio con tu peso corporal.',
		levelQ: '¿Es el ejercicio «{name}» adecuado para principiantes?',
		mistakesQ: '¿Cuáles son los errores más frecuentes?',
		level: {
			Beginner: 'Sí. En la biblioteca de ejercicios de eassy es de nivel principiante.',
			Intermediate: 'Es de nivel intermedio. Si estás empezando, aprende el movimiento con poco peso antes de cargarlo.',
			Advanced: 'Es de nivel avanzado. Coge base con variantes más sencillas antes de cargarlo con mucho peso.',
			Expert: 'Es de nivel experto, para quienes ya tienen una técnica sólida.'
		}
	},
	all: 'Todos los ejercicios'
};
