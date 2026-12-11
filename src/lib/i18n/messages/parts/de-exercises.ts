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
	all: 'Alle Übungen'
};
