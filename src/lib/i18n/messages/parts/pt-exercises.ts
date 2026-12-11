/**
 * The Exercise library copy in European Portuguese, translated from
 * en-exercises.ts (docs/translation.md). Part of `pt`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Exercícios',
		title: 'Biblioteca de exercícios: como fazer cada exercício — eassy',
		description:
			'Como fazer os exercícios mais comuns no ginásio: a execução passo a passo, os músculos que cada um trabalha, dicas de técnica e erros comuns, da biblioteca de exercícios da app eassy.',
		heading: 'A biblioteca de exercícios.',
		lead: 'Como fazer cada exercício, que músculos trabalha e que erros evitar. Os mesmos exercícios que registas na eassy.'
	},
	meta: {
		title: '{name}: como fazer e músculos trabalhados — eassy',
		description:
			'Como fazer {name}: a execução passo a passo, os músculos que trabalha, dicas de técnica e erros comuns, da biblioteca de exercícios da app eassy.'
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
			title: '{title}: como fazer cada um — eassy',
			description:
				'{title} da biblioteca de exercícios da eassy, os mais populares primeiro: como fazer cada um, que músculos trabalha e que erros evitar.'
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
			Lats: 'Exercícios para os dorsais',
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
			Calves: 'Exercícios para os gémeos'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'Por equipamento',
		lead: 'Os exercícios que podes fazer com este equipamento, os mais populares primeiro. Cada um com a execução, os músculos que trabalha e os erros a evitar.',
		more: 'Mais exercícios com este equipamento',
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
	all: 'Todos os exercícios'
};
