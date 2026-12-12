/**
 * The Exercise library copy in European Portuguese, translated from
 * en-exercises.ts (docs/translation.md). Part of `pt`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Exercícios',
		title: 'Biblioteca de exercícios: como fazer cada exercício — eassy',
		descriptions: [
			'Como fazer os exercícios mais comuns no ginásio: a execução passo a passo, os músculos que cada um trabalha, dicas de técnica e erros comuns, da biblioteca de exercícios da app eassy.',
			'Como fazer os exercícios mais comuns no ginásio: a execução passo a passo, os músculos que cada um trabalha, dicas de técnica e erros comuns.',
			'Como fazer os exercícios mais comuns no ginásio: a execução passo a passo, os músculos que cada um trabalha e erros comuns.',
		],
		heading: 'Todos os exercícios. Peito. Costas. Pernas. Ombros.',
		lead: 'Como fazer cada exercício, que músculos trabalha e que erros evitar. Os mesmos exercícios que registas na eassy.',
		/** A later page of the library: its crumb and title, and the links between pages. */
		page: 'Página {n}',
		pageTitle: 'Biblioteca de exercícios, página {n} — eassy',
		previous: 'Exercícios anteriores',
		next: 'Mais exercícios'
	},
	/** The muscle and equipment filters at the head of the Exercise library and its hubs. */
	filter: {
		muscle: 'Músculo',
		anyMuscle: 'Todos',
		equipment: 'Equipamento',
		anyEquipment: 'Todo'
	},
	meta: {
		titles: [
			'{name}: como fazer e músculos trabalhados — eassy',
			'{name}: como fazer e músculos trabalhados',
			'{name}: como fazer',
			'{name}'
		],
		descriptions: [
			'Como fazer {name}: a execução passo a passo, os músculos que trabalha, dicas de técnica e erros comuns, da biblioteca de exercícios da app eassy.',
			'Como fazer {name}: a execução passo a passo, os músculos que trabalha, dicas de técnica e erros comuns, na app eassy.',
			'Como fazer {name}: a execução passo a passo, os músculos que trabalha, dicas de técnica e erros comuns.',
			'Como fazer {name}: a execução passo a passo, os músculos que trabalha e erros comuns.',
		]
	},
	alt: '{name}',
	facts: {
		muscle: 'Músculo principal',
		equipment: 'Equipamento',
		bodyweight: 'Nenhum, peso corporal',
		difficulty: 'Nível',
		reps: 'Repetições por série',
		rest: 'Descanso entre séries'
	},
	difficulty: {
		Beginner: 'Iniciante',
		Intermediate: 'Intermédio',
		Advanced: 'Avançado',
		Expert: 'Especialista'
	},
	seconds: '{min}–{max} s',
	minutes: '{min}–{max} min',
	muscles: 'Músculos trabalhados',
	musclesLead: 'Quanto trabalha cada músculo, numa escala até 10.',
	how: 'Como fazer',
	cues: 'Dicas de técnica',
	mistakes: 'Erros comuns',
	breathing: 'Respiração',
	safety: 'Segurança',
	muscle: {
		/** The /exercises/ hub's list of Muscle hubs. */
		by: 'Por músculo',
		meta: {
			titles: [
				'{title}: como fazer cada um — eassy',
				'{title}: como fazer cada um',
				'{title}',
			],
			descriptions: [
				'{title} da biblioteca de exercícios da eassy, os mais populares primeiro: como fazer cada um, que músculos trabalha e que erros evitar.',
				'{title}, os mais populares primeiro: como fazer cada um, que músculos trabalha e que erros evitar.',
				'{title}: como fazer cada um, que músculos trabalha e que erros evitar.',
			]
		},
		lead: 'Os exercícios que mais trabalham este músculo, os mais populares primeiro. Cada um com a execução, os músculos que trabalha e os erros a evitar.',
		more: 'Mais exercícios para este músculo',
		/** Each Muscle hub's heading, by the app's muscle name. */
		titles: {
			Chest: 'Exercícios para o peito',
			Shoulders: 'Exercícios para os ombros',
			Biceps: 'Exercícios para os bíceps',
			Triceps: 'Exercícios para os tríceps',
			Forearms: 'Exercícios para os antebraços',
			Lats: 'Exercícios para as costas (dorsais)',
			Traps: 'Exercícios para os trapézios',
			'Lower Back': 'Exercícios para a lombar',
			Abs: 'Exercícios para os abdominais',
			Obliques: 'Exercícios para os oblíquos',
			Glutes: 'Exercícios para os glúteos',
			Quads: 'Exercícios para os quadríceps',
			Hamstrings: 'Exercícios para os isquiotibiais',
			Adductors: 'Exercícios para os adutores',
			Abductors: 'Exercícios para os abdutores',
			'Hip Flexors': 'Exercícios para os flexores da anca',
			Calves: 'Exercícios para os gémeos',
			'Tibialis Anterior': 'Exercícios para o tibial anterior'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'Por equipamento',
		lead: 'Os exercícios que podes fazer com este equipamento, os mais populares primeiro. Cada um com a execução, os músculos que trabalha e os erros a evitar.',
		more: 'Mais exercícios com este equipamento',
		/** Each group's short name, for the equipment filter. */
		names: {
			dumbbell: 'Halteres',
			barbell: 'Barra',
			kettlebell: 'Kettlebell',
			cable: 'Polia',
			machine: 'Máquinas',
			'smith-machine': 'Máquina de Smith',
			bands: 'Bandas elásticas',
			bodyweight: 'Peso do corpo',
			'suspension-trainer': 'Fitas de suspensão',
			'ez-bar': 'Barra EZ',
			'stability-ball': 'Bola de estabilidade',
			'medicine-ball': 'Bola medicinal',
			plates: 'Discos'
		},
		/** Each Equipment hub's heading, by group ($lib/exercises/equipment.ts). */
		titles: {
			dumbbell: 'Exercícios com halteres',
			barbell: 'Exercícios com barra',
			kettlebell: 'Exercícios com kettlebell',
			cable: 'Exercícios na polia',
			machine: 'Exercícios em máquina',
			'smith-machine': 'Exercícios na máquina de Smith',
			bands: 'Exercícios com bandas elásticas',
			bodyweight: 'Exercícios com o peso do corpo',
			'suspension-trainer': 'Exercícios com fitas de suspensão',
			'ez-bar': 'Exercícios com barra EZ',
			'stability-ball': 'Exercícios com bola de estabilidade',
			'medicine-ball': 'Exercícios com bola medicinal',
			plates: 'Exercícios com discos'
		}
	},
	similar: 'Exercícios semelhantes',
	oneRepMax: 'Calcula o teu 1RM',
	/** On a 1RM Lift variant, the link to its Exercise page. */
	form: 'Como fazer: execução, músculos trabalhados e erros comuns',
	/**
	 * The questions on every Exercise page, filled from its data: `{name}`,
	 * `{main}` and `{n}` (its main muscle and how hard, out of 10), `{others}`,
	 * `{reps}`, `{rest}` and `{list}` (equipment), and an answer per level.
	 */
	faq: {
		muscleQ: 'Que músculos trabalha o exercício «{name}»?',
		muscleA: 'Músculo principal: {main} ({n}/10). Também trabalha: {others}.',
		muscleOnly: 'Músculo principal: {main} ({n}/10).',
		setsQ: 'Quantas séries e repetições devo fazer?',
		setsA: 'A biblioteca de exercícios da eassy recomenda {reps} repetições por série e {rest} de descanso entre séries.',
		repsOnly: 'A biblioteca de exercícios da eassy recomenda {reps} repetições por série.',
		equipQ: 'De que equipamento preciso?',
		equipA: 'Precisas de: {list}.',
		equipNone: 'Nenhum: é um exercício com o peso do corpo.',
		levelQ: 'O exercício «{name}» é bom para iniciantes?',
		mistakesQ: 'Quais são os erros mais comuns?',
		level: {
			Beginner: 'Sim. Na biblioteca de exercícios da eassy é de nível iniciante.',
			Intermediate: 'É de nível intermédio. Se estás a começar, aprende primeiro o movimento com pouco peso.',
			Advanced: 'É de nível avançado. Ganha base com variantes mais simples antes de pôr muito peso.',
			Expert: 'É de nível especialista, para quem já tem uma técnica sólida.'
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
			'Alternativas a «{name}»: exercícios para os mesmos músculos — eassy',
			'Alternativas a «{name}»: exercícios para os mesmos músculos',
			'Alternativas a «{name}»',
		],
		metaDescs: [
			'Alternativas a «{name}» que trabalham os mesmos músculos, as mais parecidas primeiro: com halteres, na polia, em máquina ou sem equipamento, da biblioteca de exercícios da eassy.',
			'Alternativas a «{name}» que trabalham os mesmos músculos, as mais parecidas primeiro: com halteres, na polia, em máquina ou sem equipamento.',
			'Alternativas a «{name}» que trabalham os mesmos músculos, as mais parecidas primeiro, na app eassy.',
			'Alternativas a «{name}» que trabalham os mesmos músculos, as mais parecidas primeiro.',
		],
		lead: 'Máquina ocupada, uma articulação a queixar-se ou só queres variar? Estes exercícios da biblioteca da eassy trabalham o mesmo músculo principal que «{name}» ({muscle}) e quase todos à volta, os mais parecidos primeiro.',
		match: '{n} % de músculos em comum',
		how: 'Como os escolhemos: pela parte de músculos e de esforço em comum com «{name}» na biblioteca da eassy, com no máximo três por tipo de equipamento.',
		back: 'Como fazer «{name}»',
		link: 'Alternativas a «{name}»',
		bestQ: 'Qual é a melhor alternativa a «{name}»?',
		bestA: 'O mais parecido na biblioteca da eassy é {first}, seguido de {rest}.',
		homeQ: 'O que posso fazer em vez de «{name}» sem equipamento?',
		homeA: 'Experimenta {list}: não precisas de equipamento ou basta uma banda elástica.',
		dbQ: 'Há uma alternativa com halteres a «{name}»?',
		dbA: 'Sim: {list}.',
	},
	/**
	 * The muscle × equipment hubs: `title` puts a Muscle hub title
	 * (`{muscle}`) with a piece of equipment (`{equipment}`, from `with`).
	 */
	combo: {
		title: '{muscle} {equipment}',
		lead: 'Os exercícios da biblioteca da eassy para este músculo com este equipamento, os mais populares primeiro. Cada um com a execução, os músculos que trabalha e os erros a evitar.',
		with: {
			dumbbell: 'com halteres',
			barbell: 'com barra',
			kettlebell: 'com kettlebell',
			cable: 'na polia',
			machine: 'em máquina',
			'smith-machine': 'na máquina de Smith',
			bands: 'com bandas elásticas',
			bodyweight: 'com o peso do corpo',
			'suspension-trainer': 'com fitas de suspensão',
			'ez-bar': 'com barra EZ',
			'stability-ball': 'com bola de estabilidade',
			'medicine-ball': 'com bola medicinal',
			plates: 'com discos'
		}
	},
	/** Questions on the hubs, filled from their lists: `{title}` is the hub's, lowercased mid-sentence. */
	hubFaq: {
		bestQ: 'Quais são os melhores {title}?',
		bestA: 'Os mais populares na biblioteca de exercícios da eassy são {list}.',
		beginnerQ: 'Quais são bons para iniciantes?',
		beginnerA: 'Começa por {list}: a biblioteca da eassy classifica-os como nível iniciante.'
	},
	all: 'Todos os exercícios'
};
