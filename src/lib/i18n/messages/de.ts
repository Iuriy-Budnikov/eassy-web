import type { Messages } from './en';
import home from './parts/de-home';

/** The site's copy in German, translated from en.ts (docs/translation.md). */
const de: Messages = {
	home,
	common: {
		download: 'Laden',
		home: 'Startseite',
		footer: {
			label: 'Fußzeile',
			tools: 'Rechner',
			privacy: 'Datenschutz',
			terms: 'Nutzungsbedingungen',
			support: 'Support',
			cookies: 'Cookies'
		},
		switcher: {
			label: 'Sprache',
			current: 'Deutsch'
		},
		cookie: {
			text: 'Wir nutzen Analyse-Cookies, um zu verstehen, wie die Website genutzt wird. Erfasst wird erst, wenn du zustimmst. Mehr dazu in unserer <a href="{privacy}">Datenschutzerklärung</a>.',
			decline: 'Ablehnen',
			accept: 'Akzeptieren'
		},
		badge: { kicker: 'Laden im', wordmark: 'App Store' },
		breadcrumb: 'Brotkrümelnavigation',
		close: {
			title: 'Jeden Satz am Handgelenk erfassen.',
			lead: 'eassy ist ein kostenloser Krafttraining-Tracker für iPhone und Apple Watch.',
			meta: 'Kein Konto. Deine Daten bleiben auf deinem iPhone.'
		},
		units: 'Einheiten',
		questions: 'Fragen? Antworten.'
	},

	tools: {
		crumb: 'Rechner',
		title: 'Kraftrechner: kostenlose Rechner fürs Krafttraining — eassy',
		description:
			'Kostenlose Kraftrechner: Maximalkraft (1RM) berechnen, Arbeitsgewichte planen und Hantelscheiben pro Seite ermitteln. Ohne Anmeldung.',
		heading: 'Rechner fürs Krafttraining.',
		intro: 'Kostenlose Rechner für deine Trainingsplanung. Ohne Anmeldung, ohne Installation.',
		byLift: '{tool} nach Übung',
		oneRepMax: {
			name: '1RM-Rechner',
			summary: 'Schätze dein 1RM aus einem beliebigen Satz mit 1 bis 12 Wiederholungen.'
		},
		plates: {
			name: 'Hantelscheiben-Rechner',
			summary: 'Sieh, welche Scheiben auf jede Seite der Stange gehören, in kg oder lb.'
		},
		warmUp: {
			name: 'Aufwärm-Rechner',
			summary:
				'Aufwärmsätze für jedes Arbeitsgewicht, gerundet auf Scheiben, die du auflegen kannst.'
		},
		rpe: {
			name: 'RPE-Tabelle',
			summary:
				'Der Anteil an deinem 1RM für 1 bis 12 Wiederholungen bei RPE 6 bis 10, oder gleich die Gewichte.'
		}
	},

	oneRepMax: {
		title: '1RM-Rechner & Maximalkraftrechner: kostenlos, kg & lb — eassy',
		description:
			'Maximalkraft berechnen: dein 1RM aus einem Satz mit 1 bis 12 Wiederholungen, nach Epley, im Vergleich mit Brzycki und Lombardi. In kg und lb.',
		ldDescription:
			'Schätze dein One Rep Max (1RM) aus Gewicht und Wiederholungen eines beliebigen Satzes, mit den Formeln nach Epley, Brzycki und Lombardi.',
		name: '1RM-Rechner',
		claim: ['Dein Maximum kennen.', 'Den Test sparst du dir.'],
		lead: 'Gib einen harten Satz ein und sieh das <strong>Gewicht, das du für eine einzige Wiederholung schaffen würdest</strong>. Ohne Sicherungspartner, ohne Testtag.',
		percent: {
			title: ['Alle Prozentwerte.', 'Eine Tabelle.'],
			intro:
				'Die meisten Trainingspläne geben Gewichte in Prozent deines 1RM vor. Hier steht jedes Gewicht, berechnet aus deinem Maximum und gerundet auf das, was du auf die Stange laden kannst.'
		},
		formulas: {
			title: 'Ein Satz. Drei Formeln.',
			intro:
				'Jede Formel rechnet einen Satz etwas anders hoch. Bei einer Wiederholung kommt das Gewicht selbst heraus; mit jeder weiteren Wiederholung gehen die Ergebnisse weiter auseinander.',
			used: 'Oben verwendet',
			compare: 'Zum Vergleich',
			epley: {
				expression: 'Gewicht × (1 + Wdh. ÷ 30)',
				note: 'Die gebräuchlichste Formel und die, die eassy in der App nutzt.'
			},
			brzycki: {
				expression: 'Gewicht × 36 ÷ (37 − Wdh.)',
				note: 'Rechnet unter 10 Wiederholungen niedriger als Epley, bei 10 liegen beide gleichauf.'
			},
			lombardi: {
				expression: 'Gewicht × Wdh.^0,10',
				note: 'Eine Potenzkurve, die in den ersten Wiederholungen steil ansteigt und dann abflacht.'
			}
		},
		questions: [
			{
				q: 'Wie genau ist ein geschätztes 1RM?',
				a: 'Aus einem harten Satz mit 2–6 Wiederholungen weicht die Schätzung meist nur um wenige Prozent von dem ab, was du tatsächlich heben könntest. Mit mehr Wiederholungen wird sie ungenauer, und sie setzt voraus, dass der Satz nah am Muskelversagen war. Ein Satz mit viel Luft nach oben ergibt einen zu niedrigen Wert.'
			},
			{
				q: 'Warum nur bis {max} Wiederholungen?',
				a: 'Die Formeln sind auf schwere Sätze mit wenigen Wiederholungen abgestimmt. Ab etwa 10–12 Wiederholungen zählt Kraftausdauer mehr als Maximalkraft, und die Formeln laufen schnell auseinander. Deshalb endet dieser Rechner bei {max}.'
			},
			{
				q: 'Welche Formel soll ich nehmen?',
				a: 'Entscheide dich für eine und bleib dabei. Eine einheitliche Schätzung zeigt deinen Fortschritt besser als ein Wechsel zwischen den Formeln. Epley ist die gebräuchlichste, und eassy nutzt sie auch in der App.'
			},
			{
				q: 'Wie finde ich mit meinem 1RM meine Arbeitsgewichte?',
				a: 'Die meisten Trainingspläne geben Gewichte in Prozent deines 1RM vor: etwa 85 % für 5 Wiederholungen, etwa 75 % für 8 und etwa 65 % für 12. Die Tabelle oben rechnet jedes Gewicht aus deinem Maximum aus.'
			},
			{
				q: 'Sollte ich mein echtes 1RM lieber testen?',
				a: 'Kannst du, mit Sicherungspartner und gründlichem Aufwärmen. Davon erholst du dich aber langsam, und das Verletzungsrisiko ist höher. Für die meisten reicht es, das Maximum alle paar Wochen aus einem harten Satz neu zu schätzen.'
			}
		],
		app: {
			title: ['Dein Maximum, immer aktuell.', 'Mit jedem erfassten Satz.'],
			text: '<strong>eassy berechnet für jede Übung ein geschätztes Maximum</strong> aus deinem besten erfassten Satz, mit derselben Epley-Formel, auf iPhone und Apple Watch. Smart Progression schlägt dann das nächste Gewicht vor.'
		},
		calc: {
			yourSet: 'Dein Satz',
			weight: 'Gewicht',
			less: 'Weniger Gewicht',
			more: 'Mehr Gewicht',
			reps: 'Wiederholungen',
			estimated: 'Geschätztes 1RM',
			from: 'Aus {weight} × {reps}, nach der Epley-Formel.',
			enter: 'Gib das Gewicht ein, das du gehoben hast.'
		},
		repsWord: { one: 'Wiederholung', other: 'Wiederholungen' },
		table: {
			caption: 'Arbeitsgewichte in Prozent deines 1RM',
			percent: '% vom 1RM',
			weight: 'Gewicht',
			reps: 'ca. Wdh.'
		},
		toPlates:
			'Welche Scheiben du für jedes dieser Gewichte brauchst, zeigt dir der <a href="{href}">Hantelscheiben-Rechner</a>, Seite für Seite.',
		toWarmUp:
			'Die Aufwärmsätze bis zu deinem Arbeitsgewicht plant der <a href="{href}">Aufwärm-Rechner</a>.',
		toRpe:
			'Du trainierst nach RPE? Die <a href="{href}">RPE-Tabelle</a> macht aus deinem 1RM ein Gewicht für jede Wiederholungszahl und jedes RPE.',
		byLift: 'Nach Übung',
		allLifts: 'Alle Übungen',
		variant: {
			more: 'Wie die Schätzung entsteht und wie die Formeln im Vergleich abschneiden, erklärt der <a href="{href}">1RM-Rechner</a>.'
		}
	},

	lifts: {
		bench: {
			name: 'Bankdrücken',
			short: 'Bankdrücken',
			title: 'Bankdrücken-Rechner: 1RM und Maximalkraft berechnen — eassy',
			description:
				'Berechne dein 1RM beim Bankdrücken aus einem Satz mit 1 bis 12 Wiederholungen und sieh deine Arbeitsgewichte von 50 bis 100 %. In kg und lb.',
			calculator: 'Bankdrücken-Rechner (1RM)',
			claim: ['Dein Maximum auf der Bank.', 'Ohne Sicherungspartner.'],
			lead: 'Gib einen harten Satz Bankdrücken ein: Du siehst dein geschätztes 1RM und das Gewicht für jeden Prozentsatz, mit dem du trainierst.',
			percent: {
				title: ['Deine Gewichte beim Bankdrücken.', 'Für jeden Prozentsatz.'],
				intro:
					'Die meisten Trainingspläne geben Gewichte in Prozent deines 1RM vor. Hier steht jeder Wert, berechnet aus deinem Maximum beim Bankdrücken und gerundet auf das, was du auf die Stange laden kannst.'
			},
			testing: {
				title: 'Das echte Maximum beim Bankdrücken testen.',
				intro: 'Wenn du es wirklich wissen willst, sorg dafür, dass eine verpatzte Wiederholung keine Folgen hat.',
				steps: [
					'Drück mit Sicherungspartner oder mit Sicherheitsablagen, die am tiefsten Punkt knapp unter deiner Brust liegen.',
					'Wärm dich in vier oder fünf Sätzen auf und senk die Wiederholungen, während das Gewicht steigt: etwa 50, 70, 80 und 90 % des erwarteten Maximums.',
					'Berühr bei jeder Wiederholung die Brust und drück ohne Abfedern. Eine abgefederte Wiederholung ergibt einen zu hohen Wert.',
					'Pausier 3–5 Minuten zwischen schweren Einzelwiederholungen und hör für heute auf, sobald eine Wiederholung zäh wird.'
				]
			},
			questions: [
				{
					q: 'Ist mein 1RM beim Bankdrücken gut?',
					a: 'Das hängt von Körpergewicht, Geschlecht und Trainingserfahrung ab, eine einzelne Zahl sagt also wenig. Vergleich dein Maximum lieber mit deinem eigenen von vor ein paar Monaten: Steigt es stetig, wirkt dein Training.'
				},
				{
					q: 'Wie viel Prozent vom 1RM nehme ich für 5×5?',
					a: 'Für die meisten etwa 75–80 %; das Gewicht steht in der Tabelle oben. Wird der letzte Satz zur Quälerei, nimm beim nächsten Mal 5 % weniger.'
				},
				{
					q: 'Verändern pausierte Wiederholungen die Schätzung?',
					a: 'Etwas: Mit Pause auf der Brust fällt der Wert niedriger aus als bei durchgehenden Wiederholungen. Schätze aus Wiederholungen, wie du sie im Training machst, und mach sie jedes Mal gleich.'
				},
				{
					q: 'Wie oft sollte ich mein Maximum beim Bankdrücken neu schätzen?',
					a: 'Alle vier bis sechs Wochen oder am Ende eines Trainingsblocks. Nimm einen harten Satz mit 3–5 sauberen Wiederholungen, keinen, bei dem die Technik eingebrochen ist.'
				}
			]
		},
		squat: {
			name: 'Kniebeuge',
			short: 'Kniebeuge',
			title: 'Kniebeugen-Rechner: 1RM und Maximalkraft berechnen — eassy',
			description:
				'Berechne dein 1RM bei der Kniebeuge aus einem Satz mit 1 bis 12 Wiederholungen und sieh deine Arbeitsgewichte von 50 bis 100 %. In kg und lb.',
			calculator: 'Kniebeugen-Rechner (1RM)',
			claim: ['Dein Maximum in der Kniebeuge.', 'Ohne Quälerei.'],
			lead: 'Gib einen harten Satz Kniebeugen ein: Du siehst dein geschätztes 1RM und das Gewicht für jeden Prozentsatz, mit dem du trainierst.',
			percent: {
				title: ['Deine Gewichte bei der Kniebeuge.', 'Für jeden Prozentsatz.'],
				intro:
					'Die meisten Trainingspläne geben Gewichte in Prozent deines 1RM vor. Hier steht jeder Wert, berechnet aus deinem Maximum bei der Kniebeuge und gerundet auf das, was du auf die Stange laden kannst.'
			},
			testing: {
				title: 'Das echte Maximum bei der Kniebeuge testen.',
				intro: 'Wenn du es wirklich wissen willst, sorg dafür, dass eine verpatzte Wiederholung keine Folgen hat.',
				steps: [
					'Mach die Kniebeugen im Rack, mit Sicherheitsablagen knapp unter deinem tiefsten Punkt.',
					'Wärm dich in vier oder fünf Sätzen auf und senk die Wiederholungen, während das Gewicht steigt: etwa 50, 70, 80 und 90 % des erwarteten Maximums.',
					'Geh bei jeder Wiederholung gleich tief, auch beim Aufwärmen. Eine Wiederholung ohne volle Tiefe ist kein Maximum.',
					'Pausier 3–5 Minuten zwischen schweren Einzelwiederholungen und hör für heute auf, sobald eine Wiederholung zäh wird.'
				]
			},
			questions: [
				{
					q: 'Ist mein 1RM bei der Kniebeuge gut?',
					a: 'Das hängt von Körpergewicht, Geschlecht und Trainingserfahrung ab, eine einzelne Zahl sagt also wenig. Vergleich dein Maximum lieber mit deinem eigenen von vor ein paar Monaten: Steigt es stetig, wirkt dein Training.'
				},
				{
					q: 'Verändert die Tiefe der Kniebeuge meine Schätzung?',
					a: 'Ja. Bei einer halben Kniebeuge bewegst du mehr Gewicht als bei einer tiefen. Schätze deshalb aus Sätzen in deiner üblichen Trainingstiefe, sonst passt die Zahl nicht zu deinen Arbeitsgewichten.'
				},
				{
					q: 'High Bar oder Low Bar?',
					a: 'Low Bar schaffen die meisten etwas mehr. Wenn du beides trainierst, führ für jede Variante eine eigene Schätzung.'
				},
				{
					q: 'Wie oft sollte ich mein Maximum bei der Kniebeuge neu schätzen?',
					a: 'Alle vier bis sechs Wochen oder am Ende eines Trainingsblocks. Nimm einen harten Satz mit 3–5 Wiederholungen in voller Tiefe.'
				}
			]
		},
		deadlift: {
			name: 'Kreuzheben',
			short: 'Kreuzheben',
			title: 'Kreuzheben-Rechner: 1RM und Maximalkraft berechnen — eassy',
			description:
				'Berechne dein 1RM beim Kreuzheben aus einem Satz mit 1 bis 12 Wiederholungen und sieh deine Arbeitsgewichte von 50 bis 100 %. In kg und lb.',
			calculator: 'Kreuzheben-Rechner (1RM)',
			claim: ['Dein Maximum im Kreuzheben.', 'Ohne Maxversuch.'],
			lead: 'Gib einen harten Satz Kreuzheben ein: Du siehst dein geschätztes 1RM und das Gewicht für jeden Prozentsatz, mit dem du trainierst.',
			percent: {
				title: ['Deine Gewichte beim Kreuzheben.', 'Für jeden Prozentsatz.'],
				intro:
					'Die meisten Trainingspläne geben Gewichte in Prozent deines 1RM vor. Hier steht jeder Wert, berechnet aus deinem Maximum beim Kreuzheben und gerundet auf das, was du auf die Stange laden kannst.'
			},
			testing: {
				title: 'Das echte Maximum beim Kreuzheben testen.',
				intro: 'Wenn du es wirklich wissen willst, zählt nur eine Wiederholung, die du genauso noch einmal machen könntest.',
				steps: [
					'Zieh vom Boden mit Scheiben in voller Größe, damit die Stange auf Standardhöhe startet.',
					'Wärm dich in vier oder fünf Sätzen auf und senk die Wiederholungen, während das Gewicht steigt: etwa 50, 70, 80 und 90 % des erwarteten Maximums.',
					'Setz bei jeder Wiederholung unten neu an. Touch-and-go-Wiederholungen federn vom Boden ab und ergeben einen zu hohen Wert.',
					'Brich den Versuch ab, sobald dein Rücken rund wird. Ein Maximum, bei dem die Haltung zerfällt, taugt nicht als Trainingsgrundlage.'
				]
			},
			questions: [
				{
					q: 'Ist mein 1RM beim Kreuzheben gut?',
					a: 'Das hängt von Körpergewicht, Geschlecht und Trainingserfahrung ab, eine einzelne Zahl sagt also wenig. Vergleich dein Maximum lieber mit deinem eigenen von vor ein paar Monaten: Steigt es stetig, wirkt dein Training.'
				},
				{
					q: 'Aus wie vielen Wiederholungen sollte ich schätzen?',
					a: 'Aus drei bis fünf. Griff und unterer Rücken ermüden beim Kreuzheben schnell, deshalb liegt ein Satz mit 10 Wiederholungen meist unter deiner tatsächlichen Kraft.'
				},
				{
					q: 'Verändern Zughilfen mein Maximum?',
					a: 'Ja: Mit Zughilfen spielt der Griff keine Rolle mehr, das Maximum fällt daher oft höher aus. Schätze aus den Sätzen, mit denen du auch testen würdest.'
				},
				{
					q: 'Sumo oder klassisch?',
					a: 'Die meisten sind in einer Variante stärker als in der anderen. Wenn du beides trainierst, führ für jede eine eigene Schätzung.'
				}
			]
		}
	},

	plates: {
		title: 'Hantelscheiben-Rechner: Scheiben pro Seite berechnen — eassy',
		description:
			'Gib dein Zielgewicht ein und sieh, welche Hantelscheiben auf jede Seite der Stange gehören. Für deine Stange und die Scheiben in deinem Gym. In kg und lb.',
		ldDescription:
			'Berechnet für jedes Zielgewicht, welche Scheiben auf jede Seite einer Langhantel gehören, in kg oder lb, für deine Stange und deine Scheiben.',
		eyebrow: 'Hantelscheiben-Rechner',
		claim: ['Jedes Gewicht.', 'Scheibe für Scheibe.'],
		lead: 'Gib das Gewicht ein, das auf die Stange soll. Du siehst die <strong>Scheiben für jede Seite</strong>, passend zu deiner Stange und den Scheiben in deinem Gym.',
		toOneRepMax:
			'Du kennst dein Maximum? Der <a href="{href}">1RM-Rechner</a> zeigt dir dein Gewicht für jeden Prozentsatz.',
		toWarmUp:
			'Du arbeitest dich an einen schweren Satz heran? Der <a href="{href}">Aufwärm-Rechner</a> plant die Sätze bis dorthin.',
		loading: {
			title: ['Richtig beladen.', 'Jedes Mal.'],
			intro:
				'Mit ein paar Gewohnheiten bleibt die Stange gerade, bleiben die Scheiben an ihrem Platz und stimmt das Gewicht.',
			steps: [
				{
					title: 'Die schwersten zuerst.',
					text: 'Schieb die großen Scheiben bis an den inneren Bund, die kleineren außen dahinter. Der Rechner listet sie in dieser Reihenfolge.'
				},
				{
					title: 'Beide Seiten gleich.',
					text: 'Belade eine Seite und spiegle sie auf der anderen, bevor du hebst. Eine ungleich beladene Stange kippt und verdreht sich, schon bei einer kleinen Scheibe Unterschied.'
				},
				{
					title: 'Bei jedem Satz Verschlüsse drauf.',
					text: 'Sichere die Scheiben, damit sie nicht über die Hülse wandern. Federverschlüsse wiegen so gut wie nichts, Wettkampfverschlüsse 2,5 kg pro Stück.'
				}
			]
		},
		questions: [
			{
				q: 'Ist die Stange im Zielgewicht enthalten?',
				a: 'Ja. Gib das Gesamtgewicht ein, das du heben willst, Stange inklusive. Der Rechner zieht die Stange ab und verteilt den Rest auf beide Seiten.'
			},
			{
				q: 'Wie viel wiegt eine Hantelstange?',
				a: 'Eine olympische Langhantel wiegt 20 kg, in den USA als 45 lb verkauft (tatsächlich 44 lb). Eine olympische Frauenstange wiegt 15 kg oder 35 lb. Steht auf deiner etwas anderes, wähl „Eigene“ und gib das Gewicht ein.'
			},
			{
				q: 'Wie viel wiegt eine SZ-Stange?',
				a: 'Das hängt vom Hersteller ab: etwa 7 bis 13 kg oder 15 bis 30 lb. Der Rechner geht von 10 kg oder 25 lb aus; prüf die Angabe auf deiner Stange und nimm „Eigene“, wenn sie abweicht.'
			},
			{
				q: 'Warum lässt sich mein Gewicht nicht genau laden?',
				a: 'Scheiben kommen paarweise auf die Stange, der kleinste Sprung ist also das Doppelte deiner kleinsten Scheibe: 2,5 kg mit 1,25-kg-Scheiben, 5 lb mit 2,5-lb-Scheiben. Liegt das Ziel dazwischen, lädt der Rechner das nächstniedrigere Gewicht und nennt dir das nächsthöhere.'
			},
			{
				q: 'Kann ich kg- und lb-Scheiben mischen?',
				a: 'Ja, aber dann gehen die Summen nicht mehr glatt auf: Eine 20-kg-Scheibe wiegt 44,1 lb, eine 45-lb-Scheibe 20,4 kg. Der Rechner arbeitet immer mit einer Einheit, also nimm die, in der deine Scheiben beschriftet sind.'
			},
			{
				q: 'Zählen die Verschlüsse zum Gewicht?',
				a: 'Federverschlüsse sind so leicht, dass du sie ignorieren kannst. Wettkampfverschlüsse wiegen 2,5 kg pro Stück; wenn du sie nutzt, wähl „Eigene“ und rechne 5 kg zum Gewicht der Stange dazu.'
			}
		],
		app: {
			title: ['Das nächste Gewicht.', 'Bei jedem Satz vorgeschlagen.'],
			text: '<strong>Smart Progression schlägt dir für jede Übung das nächste Gewicht vor</strong>, ausgehend von den Sätzen, die du auf iPhone und Apple Watch erfasst. Laden, heben, eintragen.'
		},
		calc: {
			label: 'Hantelscheiben-Rechner',
			yourBar: 'Deine Stange',
			target: 'Zielgewicht',
			less: 'Weniger Gewicht',
			more: 'Mehr Gewicht',
			bar: 'Stange',
			bars: { barbell: 'Langhantel', womens: 'Frauenstange', ez: 'SZ-Stange', custom: 'Eigene' },
			barWeight: 'Gewicht der Stange',
			plates: 'Deine Scheiben',
			plateLabel: '{weight}-{unit}-Scheiben',
			eachSide: 'Pro Seite',
			noPlates: 'Keine Scheiben',
			tooHeavy: 'Das ist mehr, als je jemand gehoben hat. Gib höchstens {max} {unit} ein.',
			empty: 'Gib das Gewicht ein, das auf die Stange soll.',
			barOnly: '{target} ist nicht mehr als die Stange selbst: {bar} ohne Scheiben.',
			exact: '<strong>{total}</strong>: Stange mit {bar} und {side} pro Seite.',
			short: '<strong>{short} unter {target}.</strong> Näher als {total} kommst du mit diesen Scheiben nicht.',
			next: 'Nächste Stufe: {next}.'
		}
	},

	warmUp: {
		title: 'Aufwärm-Rechner: Aufwärmsätze berechnen, in kg & lb — eassy',
		description:
			'Aufwärmsätze berechnen: von der leeren Stange bis zu deinem Arbeitsgewicht, gerundet auf deine Hantelscheiben, mit den Scheiben pro Seite. In kg und lb.',
		ldDescription:
			'Berechnet Aufwärmsätze für jedes Arbeitsgewicht, ab der leeren Stange und gerundet auf deine Scheiben, in kg oder lb.',
		eyebrow: 'Aufwärm-Rechner',
		claim: ['Erst aufwärmen.', 'Dann schwer heben.'],
		lead: 'Gib das Gewicht deiner Arbeitssätze ein und sieh <strong>jeden Aufwärmsatz bis dahin</strong>: ab der leeren Stange und immer mit Gewichten, die du mit deinen Scheiben auflegen kannst.',
		toOneRepMax:
			'Du trainierst nach Prozent? Der <a href="{href}">1RM-Rechner</a> zeigt dir das Gewicht für jeden Prozentsatz.',
		why: {
			title: ['Spezifisch aufwärmen.', 'Mit der Übung selbst.'],
			intro:
				'Ein paar Sätze der Übung selbst, jeder etwas schwerer und kürzer als der davor: So gehst du vorbereitet in den ersten Arbeitssatz, nicht erschöpft.',
			steps: [
				{
					title: 'Mit der leeren Stange anfangen.',
					text: 'Zwei lockere Sätze nur mit der Stange schleifen den Ablauf ein und wärmen die Gelenke im vollen Bewegungsumfang auf.'
				},
				{
					title: 'Mehr Gewicht, weniger Wiederholungen.',
					text: 'Mit jedem Satz kommt Gewicht dazu, und Wiederholungen fallen weg. So gewöhnst du dich an die Last, ohne Kraft zu verschwenden, die dir in den Arbeitssätzen fehlt.'
				},
				{
					title: 'Kurze Pausen, dann geht’s los.',
					text: 'Zwischen den Aufwärmsätzen reicht etwa eine Minute. Vor dem ersten Arbeitssatz machst du deine gewohnte Pause.'
				}
			]
		},
		questions: [
			{
				q: 'Wie viele Aufwärmsätze sollte ich machen?',
				a: 'Für die meisten drei bis fünf. Der Rechner beginnt mit zwei Sätzen an der leeren Stange und ergänzt bis zu drei weitere bei 40, 60 und 80 % deines Arbeitsgewichts. Bei leichtem Arbeitsgewicht werden es weniger, weil manche Stufen sonst dasselbe Gewicht hätten.'
			},
			{
				q: 'Zählen Aufwärmsätze zum Trainingsvolumen?',
				a: 'Meist nicht. Sie sind leicht und kurz genug, um dich nicht zu ermüden, deshalb zählen die meisten nur ihre Arbeitssätze.'
			},
			{
				q: 'Warum sind es nicht genau 40, 60 und 80 %?',
				a: 'Jedes Gewicht wird auf das nächstliegende gerundet, das du mit deiner Stange und deinen Scheiben auflegen kannst. Der Rechner nimmt die Scheiben, die du im Hantelscheiben-Rechner eingestellt hast. Fehlt dir eine Scheibe, ändern sich die Sätze.'
			},
			{
				q: 'Muss ich mich vor jeder Übung aufwärmen?',
				a: 'Vor der ersten schweren Übung des Trainings und vor jeder Übung für andere Muskeln: ja, mit allen Sätzen. Trainiert die nächste Übung Muskeln, die schon warm sind, reichen meist ein, zwei Sätze bei etwa 60 und 80 %.'
			},
			{
				q: 'Und wenn mein Arbeitsgewicht kaum schwerer ist als die Stange?',
				a: 'Dann ist die Stange dein Aufwärmen. Mach einen oder zwei Sätze damit und leg los.'
			}
		],
		app: {
			title: ['Aufwärmsätze erfassen.', 'Nur Arbeitssätze zählen.'],
			text: '<strong>Markiere einen Satz in eassy als Aufwärmsatz</strong>, auf iPhone oder Apple Watch, und er fließt weder in dein Trainingsvolumen noch in deine Erholung ein.'
		},
		calc: {
			label: 'Aufwärm-Rechner',
			yourLift: 'Deine Übung',
			working: 'Arbeitsgewicht',
			less: 'Weniger Gewicht',
			more: 'Mehr Gewicht',
			platesNote: 'Die Scheiben kommen aus deinem <a href="{href}">Hantelscheiben-Rechner</a>.',
			ramp: 'Aufwärmsätze',
			weight: 'Gewicht',
			reps: 'Wdh.',
			eachSide: 'Pro Seite',
			emptyBar: 'Leere Stange',
			workSets: 'Arbeitssätze',
			barOnly: 'Keine Scheiben',
			openPlates: 'Scheiben für {weight} im Hantelscheiben-Rechner',
			empty: 'Gib das Gewicht deiner Arbeitssätze ein.',
			tooHeavy: 'Das ist mehr, als je jemand gehoben hat. Gib höchstens {max} {unit} ein.',
			atBar: '{working} wiegt nicht mehr als die leere Stange. Mach einen oder zwei Sätze damit und leg los.',
			short: '<strong>{short} unter {working}.</strong> Näher kommst du mit deinen Scheiben nicht heran, deshalb steigern sich die Sätze bis {total}.',
			howTo: 'Zwischen den Aufwärmsätzen reicht etwa eine Minute Pause. Wähl einen Satz aus, und der Hantelscheiben-Rechner zeigt dir seine Scheiben.'
		}
	},

	rpe: {
		title: 'RPE-Tabelle mit RIR: Prozent vom 1RM für 1–12 Wiederholungen — eassy',
		description:
			'RPE- und RIR-Tabelle für 1 bis 12 Wiederholungen: Prozent vom 1RM nach der Epley-Formel. Gib dein 1RM ein und lies die Gewichte in kg oder lb ab.',
		ldDescription:
			'Eine RPE- und RIR-Tabelle, die Wiederholungen und Reserve in Prozent deines 1RM umrechnet und mit deinem 1RM in Gewichte, in kg oder lb.',
		eyebrow: 'RPE-Tabelle',
		claim: ['Satz einschätzen.', 'Gewicht ablesen.'],
		lead: 'Wähl deine Wiederholungen und wie viele du in Reserve lässt. Die Tabelle zeigt, <strong>welchen Anteil deines 1RM dieser Satz braucht</strong>, und mit deinem 1RM gleich das Gewicht.',
		toOneRepMax:
			'Du kennst dein 1RM nicht? Der <a href="{href}">1RM-Rechner</a> schätzt es aus einem harten Satz und bringt dich damit hierher zurück.',
		read: {
			title: ['Zähl, was noch geht.', 'Nicht, wie es sich anfühlt.'],
			intro:
				'RPE meint hier einen einzelnen Satz und zählt die Wiederholungen, die noch drin waren, als du die Hantel abgelegt hast. RIR ist dieselbe Zahl, nur andersherum.',
			steps: [
				{
					tag: 'RPE',
					title: 'Reserve auf einer Zehnerskala.',
					text: 'RPE 10 heißt: nichts mehr drin. 9 heißt: eine Wiederholung wäre noch gegangen, 8: zwei. Ein halber Schritt wie 8,5 heißt: vielleicht noch eine.'
				},
				{
					tag: 'RIR',
					title: 'Wiederholungen in Reserve.',
					text: 'RIR zählt diese Wiederholungen direkt: RPE 8 ist RIR 2. Über jeder Spalte stehen beide, so liest du jeden Plan aus derselben Tabelle ab.'
				},
				{
					tag: 'So liest du sie',
					title: 'Erst die Zeile, dann die Spalte.',
					text: 'Such links deine Wiederholungen und oben das RPE aus deinem Plan. Wo sie sich treffen, steht der Anteil deines 1RM, den du auflegst.'
				}
			]
		},
		source: {
			title: 'Woher die Zahlen kommen.',
			intro:
				'Jede Zelle zählt die gemachten Wiederholungen und die Reserve zusammen und rechnet die Summe mit der Epley-Formel um, derselben wie im 1RM-Rechner.',
			expression: '% vom 1RM = 1 ÷ (1 + (Wdh. + RIR) ÷ 30)',
			caveat:
				'Eine Wiederholung bis zum Muskelversagen sind 100 %. Am ungenauesten ist Epley bei Einzelwiederholungen, wo die Werte ein paar Punkte unter anderen Tabellen liegen, und dort, wo Wiederholungen und RIR zusammen über 12 gehen. Nimm diese Zellen als Ausgangspunkt, das letzte Wort hat die Hantel.',
			refs: [
				'Epley B. <em>Poundage chart.</em> Boyd Epley Workout. Lincoln, NE: Body Enterprises; 1985.',
				'Helms ER, Cronin J, Storey A, Zourdos MC. <em>Application of the repetitions in reserve-based rating of perceived exertion scale for resistance training.</em> Strength and Conditioning Journal. 2016;38(4):42–49.'
			]
		},
		questions: [
			{
				q: 'Was ist RPE im Krafttraining?',
				a: 'Rate of Perceived Exertion, das subjektive Belastungsempfinden: wie schwer ein Satz war, auf einer Skala von 1 bis 10. Im Krafttraining zählt man dafür die Wiederholungen in Reserve. RPE 10 ist also ein Satz bis zum Muskelversagen, RPE 8 lässt zwei Wiederholungen übrig.'
			},
			{
				q: 'Was ist der Unterschied zwischen RPE und RIR?',
				a: 'Beide messen dasselbe, nur von zwei Seiten. RIR zählt die Wiederholungen, die noch übrig waren, RPE ist 10 minus diese Zahl. RPE 7 ist RIR 3.'
			},
			{
				q: 'Mit welchem RPE sollte ich trainieren?',
				a: 'Die meisten Arbeitssätze liegen zwischen RPE 7 und 9: schwer genug, um stärker zu werden, mit ein, zwei Wiederholungen Reserve für saubere Technik und die Erholung bis zum nächsten Training. RPE 10 bleibt für gelegentliche Tests.'
			},
			{
				q: 'Warum zeigen andere RPE-Tabellen leicht andere Werte?',
				a: 'Jede Tabelle beruht auf einer eigenen Formel oder eigenen Daten. Diese nutzt Epley, damit sie zu unserem 1RM-Rechner passt. Andere, etwa die von Reactive Training Systems, liegen bei Einzelwiederholungen ein paar Punkte höher. Der Unterschied ist kleiner als die Schwankung deiner Kraft von Tag zu Tag.'
			},
			{
				q: 'Wie schätze ich mein RPE im Satz ein?',
				a: 'Wenn du die Hantel ablegst, frag dich, wie viele saubere Wiederholungen noch gegangen wären. Am Anfang unterschätzt man meist, wie viel noch drin ist. Filme ein paar Sätze oder geh ab und zu bis zum Versagen, um dein Gefühl zu eichen.'
			}
		],
		app: {
			title: ['Training bewerten.', 'eassy plant das nächste Gewicht.'],
			text: '<strong>Trag nach jedem Training in eassy ein, wie anstrengend es war</strong>, auf Apples Skala von 0 bis 10. Das ist eine Bewertung für die ganze Einheit, nicht für einzelne Sätze, und Smart Progression rechnet damit: Nach einem Tag am Limit bleibt dein Gewicht gleich, nach einem leichten kommt etwas drauf.'
		},
		calc: {
			label: 'RPE-Tabelle',
			yourMax: 'Dein 1RM',
			less: 'Weniger Gewicht',
			more: 'Mehr Gewicht',
			empty: 'Gib dein 1RM ein, um Gewichte zu sehen. Bis dahin zeigt die Tabelle Prozent vom 1RM.',
			filled: 'Gewichte gerundet auf {step} {unit}, ein Paar der kleinsten Scheiben.',
			tooHeavy: 'Das ist mehr, als je jemand gehoben hat. Gib höchstens {max} {unit} ein.',
			legend: 'Links die Wiederholungen, oben RPE und RIR.',
			caption: 'Prozent vom 1RM nach Wiederholungen und RPE',
			rpe: 'RPE',
			rir: 'RIR',
			openPlates: 'Scheiben für {weight} im Hantelscheiben-Rechner',
			foot: 'Die Scheiben für jedes dieser Gewichte zeigt dir der <a href="{href}">Hantelscheiben-Rechner</a>.'
		}
	},

	appClose: {
		eyebrow: 'eassy',
		alt: 'eassy auf Apple Watch und iPhone: Smart Progression schlägt beim vorgebeugten Langhantelrudern 5 lb mehr vor, weil das Ziel beim letzten Mal erreicht wurde.'
	}
};

export default de;
