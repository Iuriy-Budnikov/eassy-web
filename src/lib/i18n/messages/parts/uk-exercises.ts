/**
 * The Exercise library copy in Ukrainian, translated from en-exercises.ts
 * (docs/translation.md). Part of `uk`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Вправи',
		title: 'Бібліотека вправ: як правильно виконувати кожну вправу — eassy',
		descriptions: [
			'Як виконувати найпоширеніші вправи в залі: техніка крок за кроком, м’язи, які працюють, підказки до техніки й типові помилки, з бібліотеки вправ застосунку eassy.',
			'Як виконувати найпоширеніші вправи в залі: техніка крок за кроком, м’язи, які працюють, підказки до техніки й типові помилки.',
			'Як виконувати найпоширеніші вправи в залі: техніка крок за кроком, м’язи, які працюють, і типові помилки.',
		],
		heading: 'Усі вправи. Груди. Спина. Ноги. Плечі.',
		lead: 'Як виконувати кожну вправу, які м’язи вона навантажує і яких помилок уникати. Ті самі вправи, які ви записуєте в eassy.',
		/** A later page of the library: its crumb and title, and the links between pages. */
		page: 'Сторінка {n}',
		pageTitle: 'Бібліотека вправ, сторінка {n} — eassy',
		previous: 'Попередні вправи',
		next: 'Більше вправ'
	},
	/** The muscle and equipment filters at the head of the Exercise library and its hubs. */
	filter: {
		muscle: 'М’язи',
		anyMuscle: 'Усі',
		equipment: 'Обладнання',
		anyEquipment: 'Усе'
	},
	meta: {
		titles: [
			'{name}: техніка виконання і робочі м’язи — eassy',
			'{name}: техніка виконання і робочі м’язи',
			'{name}: техніка виконання',
			'{name}'
		],
		descriptions: [
			'{name}: техніка крок за кроком, м’язи, які працюють, підказки до техніки й типові помилки, з бібліотеки вправ застосунку eassy.',
			'{name}: техніка крок за кроком, м’язи, які працюють, підказки до техніки й типові помилки.',
			'{name}: техніка крок за кроком, м’язи, які працюють, і типові помилки.',
		]
	},
	alt: '{name}',
	facts: {
		muscle: 'Основний м’яз',
		equipment: 'Обладнання',
		bodyweight: 'Не потрібне, з власною вагою',
		difficulty: 'Рівень',
		reps: 'Повторень у підході',
		rest: 'Відпочинок між підходами'
	},
	difficulty: {
		Beginner: 'Початковий',
		Intermediate: 'Середній',
		Advanced: 'Просунутий',
		Expert: 'Експертний'
	},
	seconds: '{min}–{max} с',
	minutes: '{min}–{max} хв',
	muscles: 'Які м’язи працюють',
	musclesLead: 'Наскільки працює кожен м’яз, за шкалою до 10.',
	how: 'Як виконувати',
	cues: 'Підказки до техніки',
	mistakes: 'Типові помилки',
	breathing: 'Дихання',
	safety: 'Безпека',
	muscle: {
		/** The /exercises/ hub's list of Muscle hubs. */
		by: 'За м’язами',
		meta: {
			titles: [
				'{title}: як виконувати кожну — eassy',
				'{title}: як виконувати кожну',
				'{title}',
			],
			descriptions: [
				'{title} з бібліотеки вправ eassy, спершу найпопулярніші: як виконувати кожну, які м’язи вона навантажує і яких помилок уникати.',
				'{title}, спершу найпопулярніші: як виконувати кожну, які м’язи вона навантажує і яких помилок уникати.',
				'{title}: як виконувати кожну, які м’язи вона навантажує і яких помилок уникати.',
			]
		},
		lead: 'Вправи, які найбільше навантажують цей м’яз, спершу найпопулярніші. Для кожної — техніка, робочі м’язи й типові помилки.',
		more: 'Ще вправи на цей м’яз',
		/** Each Muscle hub's heading, by the app's muscle name. */
		titles: {
			Chest: 'Вправи на груди',
			Shoulders: 'Вправи на плечі',
			Biceps: 'Вправи на біцепс',
			Triceps: 'Вправи на трицепс',
			Forearms: 'Вправи на передпліччя',
			Lats: 'Вправи на спину (широкий м’яз)',
			Traps: 'Вправи на трапецію',
			'Lower Back': 'Вправи на поперек',
			Abs: 'Вправи на прес',
			Obliques: 'Вправи на косі м’язи живота',
			Glutes: 'Вправи на сідниці',
			Quads: 'Вправи на ноги (квадрицепс)',
			Hamstrings: 'Вправи на задню поверхню стегна',
			Adductors: 'Вправи на привідні м’язи',
			Abductors: 'Вправи на відвідні м’язи',
			'Hip Flexors': 'Вправи на згиначі стегна',
			Calves: 'Вправи на литки',
			'Tibialis Anterior': 'Вправи на передній великогомілковий м’яз'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'За обладнанням',
		lead: 'Вправи, які можна виконувати з цим обладнанням, спершу найпопулярніші. Для кожної — техніка, робочі м’язи й типові помилки.',
		more: 'Ще вправи з цим обладнанням',
		/** Each group's short name, for the equipment filter. */
		names: {
			dumbbell: 'Гантелі',
			barbell: 'Штанга',
			kettlebell: 'Гиря',
			cable: 'Блоки',
			machine: 'Тренажери',
			'smith-machine': 'Машина Сміта',
			bands: 'Резинка',
			bodyweight: 'Власна вага',
			'suspension-trainer': 'Петлі',
			'ez-bar': 'EZ-штанга',
			'stability-ball': 'Фітбол',
			'medicine-ball': 'Медбол',
			plates: 'Млинці'
		},
		/** Each Equipment hub's heading, by group ($lib/exercises/equipment.ts). */
		titles: {
			dumbbell: 'Вправи з гантелями',
			barbell: 'Вправи зі штангою',
			kettlebell: 'Вправи з гирею',
			cable: 'Вправи на блоках',
			machine: 'Вправи на тренажерах',
			'smith-machine': 'Вправи в машині Сміта',
			bands: 'Вправи з резинкою',
			bodyweight: 'Вправи з власною вагою',
			'suspension-trainer': 'Вправи на петлях',
			'ez-bar': 'Вправи з EZ-штангою',
			'stability-ball': 'Вправи з фітболом',
			'medicine-ball': 'Вправи з медболом',
			plates: 'Вправи з млинцями'
		}
	},
	similar: 'Схожі вправи',
	oneRepMax: 'Розрахуйте свій 1ПМ',
	/** On a 1RM Lift variant, the link to its Exercise page. */
	form: 'Як виконувати: техніка, робочі м’язи й типові помилки',
	/**
	 * The questions on every Exercise page, filled from its data: `{name}`,
	 * `{main}` and `{n}` (its main muscle and how hard, out of 10), `{others}`,
	 * `{reps}`, `{rest}` and `{list}` (equipment), and an answer per level.
	 */
	faq: {
		muscleQ: 'Які м’язи працюють у вправі «{name}»?',
		muscleA: 'Основний м’яз: {main} ({n}/10). Також працюють: {others}.',
		muscleOnly: 'Основний м’яз: {main} ({n}/10).',
		setsQ: 'Скільки підходів і повторень робити?',
		setsA: 'Бібліотека вправ eassy радить {reps} повторень у підході та {rest} відпочинку між підходами.',
		repsOnly: 'Бібліотека вправ eassy радить {reps} повторень у підході.',
		equipQ: 'Яке обладнання потрібне?',
		equipA: 'Знадобиться: {list}.',
		equipNone: 'Ніякого: це вправа з власною вагою.',
		levelQ: 'Чи підходить вправа «{name}» новачкам?',
		mistakesQ: 'Які помилки трапляються найчастіше?',
		level: {
			Beginner: 'Так. У бібліотеці вправ eassy це вправа початкового рівня.',
			Intermediate: 'Це вправа середнього рівня. Якщо ви новачок, спершу освойте рух із легкою вагою.',
			Advanced: 'Це вправа просунутого рівня. Спершу наберіться досвіду на простіших варіантах, а вже потім беріть велику вагу.',
			Expert: 'Це вправа експертного рівня, для досвідчених атлетів із надійною технікою.'
		}
	},
	/**
	 * The alternatives pages: `{name}` is the exercise, `{muscle}` its main
	 * muscle, `{first}`, `{rest}` and `{list}` swaps, each wrapped in `quote`.
	 */
	swaps: {
		quote: ['«', '»'],
		heading: 'Чим замінити вправу «{name}»',
		metaTitles: [
			'Чим замінити «{name}»: вправи на ті самі м’язи — eassy',
			'Чим замінити «{name}»: вправи на ті самі м’язи',
			'Чим замінити «{name}»',
		],
		metaDescs: [
			'Альтернативи вправі «{name}», що навантажують ті самі м’язи, спершу найближчі: з гантелями, на блоках, у тренажерах або без обладнання, з бібліотеки вправ eassy.',
			'Альтернативи вправі «{name}», що навантажують ті самі м’язи, спершу найближчі: з гантелями, на блоках, у тренажерах або без обладнання.',
			'Альтернативи вправі «{name}», що навантажують ті самі м’язи, спершу найближчі.',
		],
		lead: 'Тренажер зайнятий, болить суглоб чи просто хочеться різноманіття? Ці вправи з бібліотеки eassy навантажують той самий основний м’яз, що й «{name}» ({muscle}), і більшість м’язів довкола, спершу найближчі.',
		match: 'Збіг м’язів {n} %',
		how: 'Як ми їх добираємо: за тим, наскільки м’язи й навантаження збігаються з вправою «{name}» у бібліотеці eassy, і не більше трьох з одним видом обладнання.',
		back: 'Як виконувати «{name}»',
		link: 'Чим замінити «{name}»',
		bestQ: 'Чим найкраще замінити «{name}»?',
		bestA: 'Найближча за м’язами вправа в бібліотеці eassy: {first}. Далі йдуть {rest}.',
		homeQ: 'Чим замінити «{name}» без обладнання?',
		homeA: 'Спробуйте {list}: обладнання не потрібне або вистачить гумової стрічки.',
		dbQ: 'Чи можна замінити «{name}» вправою з гантелями?',
		dbA: 'Так: {list}.',
	},
	/**
	 * The muscle × equipment hubs: `title` puts a Muscle hub title
	 * (`{muscle}`) with a piece of equipment (`{equipment}`, from `with`).
	 */
	combo: {
		title: '{muscle} {equipment}',
		lead: 'Вправи з бібліотеки eassy на цей м’яз із цим обладнанням, спершу найпопулярніші. Для кожної — техніка, робочі м’язи й типові помилки.',
		with: {
			dumbbell: 'з гантелями',
			barbell: 'зі штангою',
			kettlebell: 'з гирею',
			cable: 'на блоках',
			machine: 'у тренажерах',
			'smith-machine': 'у машині Сміта',
			bands: 'з резинкою',
			bodyweight: 'вдома',
			'suspension-trainer': 'на петлях',
			'ez-bar': 'з EZ-штангою',
			'stability-ball': 'з фітболом',
			'medicine-ball': 'з медболом',
			plates: 'з млинцями'
		}
	},
	/** Questions on the hubs, filled from their lists: `{title}` is the hub's, lowercased mid-sentence. */
	hubFaq: {
		bestQ: 'Які найкращі {title}?',
		bestA: 'Найпопулярніші в бібліотеці вправ eassy: {list}.',
		beginnerQ: 'Які з них підходять новачкам?',
		beginnerA: 'Почніть із таких: {list}. У бібліотеці eassy це вправи початкового рівня.'
	},
	all: 'Усі вправи'
};
