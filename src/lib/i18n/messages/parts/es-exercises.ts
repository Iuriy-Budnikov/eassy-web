/**
 * The Exercise library copy in Spanish, translated from en-exercises.ts
 * (docs/translation.md). Part of `es`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Ejercicios',
		title: 'Biblioteca de ejercicios: cómo hacer cada ejercicio — eassy',
		descriptions: [
			'Cómo hacer los ejercicios más habituales del gimnasio: la técnica paso a paso, los músculos que trabaja cada uno, claves de técnica y errores frecuentes, de la biblioteca de ejercicios de la app eassy.',
			'Cómo hacer los ejercicios más habituales del gimnasio: la técnica paso a paso, los músculos que trabaja cada uno, claves de técnica y errores frecuentes.',
			'Cómo hacer los ejercicios más habituales del gimnasio: la técnica paso a paso, los músculos que trabaja cada uno y errores frecuentes.',
		],
		heading: 'Todos los ejercicios. Pecho. Espalda. Piernas. Hombros.',
		lead: 'Cómo hacer cada ejercicio, qué músculos trabaja y qué errores evitar. Los mismos ejercicios que registras en eassy.',
		/** A later page of the library: its crumb and title, and the links between pages. */
		page: 'Página {n}',
		pageTitle: 'Biblioteca de ejercicios, página {n} — eassy',
		previous: 'Ejercicios anteriores',
		next: 'Más ejercicios'
	},
	/** The muscle and equipment filters at the head of the Exercise library and its hubs. */
	filter: {
		muscle: 'Músculo',
		anyMuscle: 'Todos',
		equipment: 'Material',
		anyEquipment: 'Todo'
	},
	meta: {
		titles: [
			'{name}: cómo hacerlo y músculos trabajados — eassy',
			'{name}: cómo hacerlo y músculos trabajados',
			'{name}: cómo hacerlo',
			'{name}'
		],
		descriptions: [
			'Cómo hacer {name}: la técnica paso a paso, los músculos que trabaja, claves de técnica y errores frecuentes, de la biblioteca de ejercicios de la app eassy.',
			'Cómo hacer {name}: la técnica paso a paso, los músculos que trabaja, claves de técnica y errores frecuentes, en la app eassy.',
			'Cómo hacer {name}: la técnica paso a paso, los músculos que trabaja, claves de técnica y errores frecuentes.',
			'Cómo hacer {name}: la técnica paso a paso, los músculos que trabaja y errores frecuentes.',
		]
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
			titles: [
				'{title}: cómo hacer cada uno — eassy',
				'{title}: cómo hacer cada uno',
				'{title}',
			],
			descriptions: [
				'{title} de la biblioteca de ejercicios de eassy, los más populares primero: cómo hacer cada uno, qué músculos trabaja y qué errores evitar.',
				'{title}, los más populares primero: cómo hacer cada uno, qué músculos trabaja y qué errores evitar.',
				'{title}: cómo hacer cada uno, qué músculos trabaja y qué errores evitar.',
			]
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
			Lats: 'Ejercicios de espalda (dorsales)',
			Traps: 'Ejercicios de trapecio',
			'Lower Back': 'Ejercicios lumbares',
			Abs: 'Ejercicios abdominales',
			Obliques: 'Ejercicios de oblicuos',
			Glutes: 'Ejercicios de glúteos',
			Quads: 'Ejercicios de cuádriceps',
			Hamstrings: 'Ejercicios de isquiotibiales',
			Adductors: 'Ejercicios de aductores',
			Abductors: 'Ejercicios de abductores',
			'Hip Flexors': 'Ejercicios de psoas y flexores de cadera',
			Calves: 'Ejercicios de gemelos',
			'Tibialis Anterior': 'Ejercicios de tibial anterior'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'Por material',
		lead: 'Los ejercicios que puedes hacer con este material, los más populares primero. Cada uno con su técnica, los músculos que trabaja y los errores que evitar.',
		more: 'Más ejercicios con este material',
		/** Each group's short name, for the equipment filter. */
		names: {
			dumbbell: 'Mancuernas',
			barbell: 'Barra',
			kettlebell: 'Kettlebell',
			cable: 'Polea',
			machine: 'Máquinas',
			'smith-machine': 'Multipower',
			bands: 'Gomas elásticas',
			bodyweight: 'Sin material',
			'suspension-trainer': 'TRX',
			'ez-bar': 'Barra EZ',
			'stability-ball': 'Fitball',
			'medicine-ball': 'Balón medicinal',
			plates: 'Discos'
		},
		/** Each Equipment hub's heading, by group ($lib/exercises/equipment.ts). */
		titles: {
			dumbbell: 'Ejercicios con mancuernas',
			barbell: 'Ejercicios con barra',
			kettlebell: 'Ejercicios con kettlebell',
			cable: 'Ejercicios con polea',
			machine: 'Ejercicios en máquina',
			'smith-machine': 'Ejercicios en multipower',
			bands: 'Ejercicios con gomas elásticas',
			bodyweight: 'Ejercicios sin material',
			'suspension-trainer': 'Ejercicios con TRX',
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
	/**
	 * The alternatives pages: `{name}` is the exercise, `{muscle}` its main
	 * muscle, `{first}`, `{rest}` and `{list}` swaps, each wrapped in `quote`.
	 */
	swaps: {
		quote: ['«', '»'],
		heading: 'Alternativas a «{name}»',
		metaTitles: [
			'Alternativas a «{name}»: ejercicios para los mismos músculos — eassy',
			'Alternativas a «{name}»: ejercicios para los mismos músculos',
			'Alternativas a «{name}»',
		],
		metaDescs: [
			'Alternativas a «{name}» que trabajan los mismos músculos, primero las más parecidas: con mancuernas, en polea, en máquina o sin material, de la biblioteca de ejercicios de eassy.',
			'Alternativas a «{name}» que trabajan los mismos músculos, primero las más parecidas: con mancuernas, en polea, en máquina o sin material.',
			'Alternativas a «{name}» que trabajan los mismos músculos, primero las más parecidas, en la app eassy.',
			'Alternativas a «{name}» que trabajan los mismos músculos, primero las más parecidas.',
		],
		lead: '¿La máquina está ocupada, te molesta una articulación o solo quieres variar? Estos ejercicios de la biblioteca de eassy trabajan el mismo músculo principal que «{name}» ({muscle}) y casi todos los de alrededor, primero los más parecidos.',
		match: '{n} % de coincidencia muscular',
		how: 'Cómo los elegimos: por cuánto coinciden los músculos y la carga con «{name}» en la biblioteca de eassy, con un máximo de tres por tipo de material.',
		back: 'Cómo hacer «{name}»',
		link: 'Alternativas a «{name}»',
		bestQ: '¿Cuál es la mejor alternativa a «{name}»?',
		bestA: 'El más parecido en la biblioteca de eassy es {first}, seguido de {rest}.',
		homeQ: '¿Qué puedo hacer en lugar de «{name}» sin material?',
		homeA: 'Prueba {list}: no necesitas material o te basta una banda elástica.',
		dbQ: '¿Hay una alternativa con mancuernas a «{name}»?',
		dbA: 'Sí: {list}.',
	},
	/**
	 * The muscle × equipment hubs: `title` puts a Muscle hub title
	 * (`{muscle}`) with a piece of equipment (`{equipment}`, from `with`).
	 */
	combo: {
		title: '{muscle} {equipment}',
		lead: 'Los ejercicios de la biblioteca de eassy para este músculo con este material, los más populares primero. Cada uno con su técnica, los músculos que trabaja y los errores que evitar.',
		with: {
			dumbbell: 'con mancuernas',
			barbell: 'con barra',
			kettlebell: 'con kettlebell',
			cable: 'con polea',
			machine: 'en máquina',
			'smith-machine': 'en multipower',
			bands: 'con gomas elásticas',
			bodyweight: 'sin material',
			'suspension-trainer': 'con TRX',
			'ez-bar': 'con barra EZ',
			'stability-ball': 'con fitball',
			'medicine-ball': 'con balón medicinal',
			plates: 'con discos'
		}
	},
	/** Questions on the hubs, filled from their lists: `{title}` is the hub's, lowercased mid-sentence. */
	hubFaq: {
		bestQ: '¿Cuáles son los mejores {title}?',
		bestA: 'Los más populares en la biblioteca de ejercicios de eassy son {list}.',
		beginnerQ: '¿Cuáles son buenos para principiantes?',
		beginnerA: 'Empieza por {list}: la biblioteca de eassy los clasifica como de nivel principiante.'
	},
	all: 'Todos los ejercicios'
};
