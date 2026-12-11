/**
 * The Exercise library copy in German, translated from en-exercises.ts
 * (docs/translation.md). Part of `de`, as `exercises`.
 */
export default {
	hub: {
		crumb: 'Übungen',
		title: 'Übungsbibliothek: So führst du jede Übung richtig aus — eassy',
		description:
			'So machst du die gängigsten Übungen im Gym: Ausführung Schritt für Schritt, beanspruchte Muskeln, Technik-Tipps und typische Fehler, aus der Übungsbibliothek der eassy-App.',
		heading: 'Die Übungsbibliothek.',
		lead: 'Wie du jede Übung ausführst, welche Muskeln sie trainiert und welche Fehler du vermeiden solltest. Dieselben Übungen, die du in eassy protokollierst.'
	},
	meta: {
		title: '{name}: richtige Ausführung und beanspruchte Muskeln — eassy',
		description:
			'{name} richtig ausführen: Schritt für Schritt, beanspruchte Muskeln, Technik-Tipps und typische Fehler, aus der Übungsbibliothek der eassy-App.'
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
			title: '{title}: So führst du jede richtig aus — eassy',
			description:
				'{title} aus der Übungsbibliothek von eassy, die beliebtesten zuerst: Ausführung, beanspruchte Muskeln und typische Fehler.'
		},
		lead: 'Die Übungen, die diesen Muskel am stärksten fordern, die beliebtesten zuerst. Zu jeder: Ausführung, beanspruchte Muskeln und typische Fehler.',
		more: 'Weitere Übungen für diesen Muskel',
		/** Each Muscle hub's heading, by the app's muscle name. */
		titles: {
			Chest: 'Brustübungen',
			Shoulders: 'Schulterübungen',
			Biceps: 'Bizepsübungen',
			Triceps: 'Trizepsübungen',
			Forearms: 'Unterarmübungen',
			Lats: 'Latissimus-Übungen',
			Traps: 'Trapezius-Übungen',
			'Lower Back': 'Übungen für den unteren Rücken',
			Abs: 'Bauchmuskelübungen',
			Obliques: 'Übungen für die schrägen Bauchmuskeln',
			Glutes: 'Übungen für die Gesäßmuskeln',
			Quads: 'Quadrizeps-Übungen',
			Hamstrings: 'Beinbeuger-Übungen',
			Adductors: 'Adduktoren-Übungen',
			Abductors: 'Abduktoren-Übungen',
			'Hip Flexors': 'Hüftbeuger-Übungen',
			Calves: 'Wadenübungen'
		}
	},
	equipment: {
		/** The /exercises/ hub's list of Equipment hubs. */
		by: 'Nach Equipment',
		lead: 'Die Übungen, die du mit diesem Equipment machen kannst, die beliebtesten zuerst. Zu jeder: Ausführung, beanspruchte Muskeln und typische Fehler.',
		more: 'Weitere Übungen mit diesem Equipment',
		/** Each Equipment hub's heading, by group ($lib/exercises/equipment.ts). */
		titles: {
			dumbbell: 'Kurzhantel-Übungen',
			barbell: 'Langhantel-Übungen',
			kettlebell: 'Kettlebell-Übungen',
			cable: 'Kabelzug-Übungen',
			machine: 'Übungen an Geräten',
			'smith-machine': 'Übungen an der Smith-Maschine',
			bands: 'Übungen mit Fitnessbändern',
			bodyweight: 'Übungen mit dem eigenen Körpergewicht',
			'suspension-trainer': 'Übungen mit dem Schlingentrainer',
			'ez-bar': 'Übungen mit der EZ-Stange',
			'stability-ball': 'Übungen mit dem Gymnastikball',
			'medicine-ball': 'Übungen mit dem Medizinball',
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
	all: 'Alle Übungen'
};
