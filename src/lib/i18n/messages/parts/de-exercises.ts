/**
 * The Exercise library copy in German, translated from en-exercises.ts
 * (docs/translation.md). Part of `de`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Übungen',
		title: 'Übungsbibliothek: So führst du jede Übung richtig aus — eassy',
		descriptions: [
			'So machst du die gängigsten Übungen im Gym: Ausführung Schritt für Schritt, beanspruchte Muskeln, Technik-Tipps und typische Fehler, aus der Übungsbibliothek der eassy-App.',
			'So machst du die gängigsten Übungen im Gym: Ausführung Schritt für Schritt, beanspruchte Muskeln, Technik-Tipps und typische Fehler.',
			'So machst du die gängigsten Übungen im Gym: Ausführung Schritt für Schritt, beanspruchte Muskeln und typische Fehler.',
		],
		heading: 'Alle Übungen. Brust. Rücken. Beine. Schultern.',
		lead: 'Wie du jede Übung ausführst, welche Muskeln sie trainiert und welche Fehler du vermeiden solltest. Dieselben Übungen, die du in eassy protokollierst.',
		/** A later page of the library: its crumb and title, and the links between pages. */
		page: 'Seite {n}',
		pageTitle: 'Übungsbibliothek, Seite {n} — eassy',
		previous: 'Vorherige Übungen',
		next: 'Mehr Übungen'
	},
	/** The muscle and equipment filters at the head of the Exercise library and its hubs. */
	filter: {
		muscle: 'Muskel',
		anyMuscle: 'Alle',
		equipment: 'Equipment',
		anyEquipment: 'Alles'
	},
	meta: {
		titles: [
			'{name}: richtige Ausführung und beanspruchte Muskeln — eassy',
			'{name}: richtige Ausführung und beanspruchte Muskeln',
			'{name}: richtige Ausführung',
			'{name}'
		],
		descriptions: [
			'{name} richtig ausführen: Schritt für Schritt, beanspruchte Muskeln, Technik-Tipps und typische Fehler, aus der Übungsbibliothek der eassy-App.',
			'{name} richtig ausführen: Schritt für Schritt, beanspruchte Muskeln, Technik-Tipps und typische Fehler, in der eassy-App.',
			'{name} richtig ausführen: Schritt für Schritt, beanspruchte Muskeln, Technik-Tipps und typische Fehler.',
			'{name} richtig ausführen: Schritt für Schritt, beanspruchte Muskeln und typische Fehler.',
		]
	},
	alt: '{name}',
	facts: {
		muscle: 'Hauptmuskel',
		equipment: 'Equipment',
		bodyweight: 'Keins, nur Körpergewicht',
		difficulty: 'Level',
		reps: 'Wiederholungen pro Satz',
		rest: 'Pause zwischen den Sätzen'
	},
	difficulty: {
		Beginner: 'Anfänger',
		Intermediate: 'Fortgeschritten',
		Advanced: 'Erfahren',
		Expert: 'Profi'
	},
	seconds: '{min}–{max} s',
	minutes: '{min}–{max} min',
	muscles: 'Beanspruchte Muskeln',
	musclesLead: 'Wie stark jeder Muskel arbeitet, auf einer Skala bis 10.',
	how: 'So geht’s',
	cues: 'Technik-Tipps',
	mistakes: 'Typische Fehler',
	breathing: 'Atmung',
	safety: 'Sicherheit',
	muscle: {
		/** The /exercises/ hub's list of Muscle hubs. */
		by: 'Nach Muskel',
		meta: {
			titles: [
				'{title}: So führst du jede richtig aus — eassy',
				'{title}: So führst du jede richtig aus',
				'{title}',
			],
			descriptions: [
				'{title} aus der Übungsbibliothek von eassy, die beliebtesten zuerst: Ausführung, beanspruchte Muskeln und typische Fehler.',
				'{title}, die beliebtesten zuerst: Ausführung, beanspruchte Muskeln und typische Fehler.',
				'{title}: Ausführung, beanspruchte Muskeln und typische Fehler.',
			]
		},
		lead: 'Die Übungen, die diesen Muskel am stärksten fordern, die beliebtesten zuerst. Zu jeder: Ausführung, beanspruchte Muskeln und typische Fehler.',
		more: 'Weitere Übungen für diesen Muskel',
		/** Each Muscle hub's heading, by the app's muscle name. */
		titles: {
			Chest: 'Brust-Übungen',
			Shoulders: 'Schulter-Übungen',
			Biceps: 'Bizeps-Übungen',
			Triceps: 'Trizeps-Übungen',
			Forearms: 'Unterarm-Übungen',
			Lats: 'Rückenübungen für den Latissimus',
			Traps: 'Trapezius-Übungen',
			'Lower Back': 'Übungen für den unteren Rücken',
			Abs: 'Bauchübungen',
			Obliques: 'Übungen für die seitlichen Bauchmuskeln',
			Glutes: 'Po-Übungen',
			Quads: 'Oberschenkel-Übungen (Quadrizeps)',
			Hamstrings: 'Beinbeuger-Übungen (Hamstrings)',
			Adductors: 'Adduktoren-Übungen',
			Abductors: 'Abduktoren-Übungen',
			'Hip Flexors': 'Hüftbeuger-Übungen',
			Calves: 'Waden-Übungen',
			'Tibialis Anterior': 'Übungen für den Schienbeinmuskel'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'Nach Equipment',
		lead: 'Die Übungen, die du mit diesem Equipment machen kannst, die beliebtesten zuerst. Zu jeder: Ausführung, beanspruchte Muskeln und typische Fehler.',
		more: 'Weitere Übungen mit diesem Equipment',
		/** Each group's short name, for the equipment filter. */
		names: {
			dumbbell: 'Kurzhanteln',
			barbell: 'Langhantel',
			kettlebell: 'Kettlebell',
			cable: 'Kabelzug',
			machine: 'Geräte',
			'smith-machine': 'Multipresse',
			bands: 'Theraband',
			bodyweight: 'Ohne Geräte',
			'suspension-trainer': 'Schlingentrainer',
			'ez-bar': 'SZ-Stange',
			'stability-ball': 'Pezziball',
			'medicine-ball': 'Medizinball',
			plates: 'Hantelscheiben'
		},
		/** Each Equipment hub's heading, by group ($lib/exercises/equipment.ts). */
		titles: {
			dumbbell: 'Kurzhantel-Übungen',
			barbell: 'Langhantel-Übungen',
			kettlebell: 'Kettlebell-Übungen',
			cable: 'Kabelzug-Übungen',
			machine: 'Übungen an Geräten',
			'smith-machine': 'Übungen an der Multipresse',
			bands: 'Theraband-Übungen',
			bodyweight: 'Übungen ohne Geräte',
			'suspension-trainer': 'TRX-Übungen mit dem Schlingentrainer',
			'ez-bar': 'Übungen mit der SZ-Stange',
			'stability-ball': 'Pezziball-Übungen',
			'medicine-ball': 'Medizinball-Übungen',
			plates: 'Übungen mit Hantelscheiben'
		}
	},
	similar: 'Ähnliche Übungen',
	oneRepMax: 'Berechne dein 1RM',
	/** On a 1RM Lift variant, the link to its Exercise page. */
	form: 'So geht’s: Ausführung, beanspruchte Muskeln und typische Fehler',
	/**
	 * The questions on every Exercise page, filled from its data: `{name}`,
	 * `{main}` and `{n}` (its main muscle and how hard, out of 10), `{others}`,
	 * `{reps}`, `{rest}` and `{list}` (equipment), and an answer per level.
	 */
	faq: {
		muscleQ: 'Welche Muskeln trainiert die Übung „{name}“?',
		muscleA: 'Hauptmuskel: {main} ({n}/10). Außerdem beansprucht: {others}.',
		muscleOnly: 'Hauptmuskel: {main} ({n}/10).',
		setsQ: 'Wie viele Sätze und Wiederholungen sollte ich machen?',
		setsA: 'Die Übungsbibliothek von eassy empfiehlt {reps} Wiederholungen pro Satz und {rest} Pause zwischen den Sätzen.',
		repsOnly: 'Die Übungsbibliothek von eassy empfiehlt {reps} Wiederholungen pro Satz.',
		equipQ: 'Welches Equipment brauche ich?',
		equipA: 'Du brauchst: {list}.',
		equipNone: 'Keins: Die Übung machst du mit deinem Körpergewicht.',
		levelQ: 'Ist die Übung „{name}“ für Anfänger geeignet?',
		mistakesQ: 'Was sind die häufigsten Fehler?',
		level: {
			Beginner: 'Ja. In der Übungsbibliothek von eassy gilt sie als Anfängerübung.',
			Intermediate: 'Sie gilt als Übung für Fortgeschrittene. Wenn du neu bist, lern die Bewegung zuerst mit wenig Gewicht.',
			Advanced: 'Sie gilt als Übung für Erfahrene. Bau zuerst mit einfacheren Varianten eine Grundlage auf, bevor du schwer belastest.',
			Expert: 'Sie gilt als Profi-Übung, für Sportler mit sicherer Technik.'
		}
	},
	/**
	 * The alternatives pages: `{name}` is the exercise, `{muscle}` its main
	 * muscle, `{first}`, `{rest}` and `{list}` swaps, each wrapped in `quote`.
	 */
	swaps: {
		quote: ['„', '“'],
		heading: 'Alternativen zu „{name}“',
		metaTitles: [
			'Alternativen zu „{name}“: Übungen für dieselben Muskeln — eassy',
			'Alternativen zu „{name}“: Übungen für dieselben Muskeln',
			'Alternativen zu „{name}“',
		],
		metaDescs: [
			'Alternativen zu „{name}“, die dieselben Muskeln trainieren, die ähnlichsten zuerst: mit Kurzhanteln, am Kabelzug, an Geräten oder ohne Equipment, aus der Übungsbibliothek von eassy.',
			'Alternativen zu „{name}“, die dieselben Muskeln trainieren, die ähnlichsten zuerst: mit Kurzhanteln, am Kabelzug, an Geräten oder ohne Equipment.',
			'Alternativen zu „{name}“, die dieselben Muskeln trainieren, die ähnlichsten zuerst, in der eassy-App.',
			'Alternativen zu „{name}“, die dieselben Muskeln trainieren, die ähnlichsten zuerst.',
		],
		lead: 'Gerät besetzt, Gelenk zwickt oder Lust auf Abwechslung? Diese Übungen aus der Bibliothek von eassy trainieren denselben Hauptmuskel wie „{name}“ ({muscle}) und die meisten Muskeln drumherum, die ähnlichsten zuerst.',
		match: '{n} % Muskelübereinstimmung',
		how: 'So wählen wir aus: danach, wie stark sich Muskeln und Belastung mit „{name}“ in der Bibliothek von eassy decken, höchstens drei pro Art von Equipment.',
		back: 'So geht „{name}“',
		link: 'Alternativen zu „{name}“',
		bestQ: 'Was ist die beste Alternative zu „{name}“?',
		bestA: 'Am ähnlichsten ist in der Bibliothek von eassy {first}, danach {rest}.',
		homeQ: 'Was kann ich statt „{name}“ ohne Equipment machen?',
		homeA: 'Probier {list}: Dafür brauchst du kein Equipment oder nur ein Fitnessband.',
		dbQ: 'Gibt es eine Kurzhantel-Alternative zu „{name}“?',
		dbA: 'Ja: {list}.',
	},
	/**
	 * The muscle × equipment hubs: `title` puts a Muscle hub title
	 * (`{muscle}`) with a piece of equipment (`{equipment}`, from `with`).
	 */
	combo: {
		title: '{muscle} {equipment}',
		lead: 'Die Übungen aus der Bibliothek von eassy für diesen Muskel mit diesem Equipment, die beliebtesten zuerst. Zu jeder: Ausführung, beanspruchte Muskeln und typische Fehler.',
		with: {
			dumbbell: 'mit Kurzhanteln',
			barbell: 'mit der Langhantel',
			kettlebell: 'mit der Kettlebell',
			cable: 'am Kabelzug',
			machine: 'an Geräten',
			'smith-machine': 'an der Multipresse',
			bands: 'mit dem Theraband',
			bodyweight: 'ohne Geräte',
			'suspension-trainer': 'mit dem TRX',
			'ez-bar': 'mit der SZ-Stange',
			'stability-ball': 'mit dem Pezziball',
			'medicine-ball': 'mit dem Medizinball',
			plates: 'mit Hantelscheiben'
		}
	},
	/** Questions on the hubs, filled from their lists: `{title}` is the hub's, lowercased mid-sentence. */
	hubFaq: {
		bestQ: 'Was sind die besten {title}?',
		bestA: 'Am beliebtesten in der Übungsbibliothek von eassy sind {list}.',
		beginnerQ: 'Welche davon eignen sich für Anfänger?',
		beginnerA: 'Fang mit {list} an: Die Bibliothek von eassy stuft sie als Anfängerübungen ein.'
	},
	all: 'Alle Übungen'
};
