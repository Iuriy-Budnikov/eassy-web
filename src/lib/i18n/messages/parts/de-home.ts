/**
 * The homepage's copy in German, translated from en-home.ts
 * (docs/translation.md). Part of `de`, as `home`.
 */
export default {
	meta: {
		title: 'eassy — Trainingstagebuch-App für Krafttraining & Apple Watch',
		description:
			'Kostenlose Krafttraining-App und Trainingstagebuch für iPhone und Apple Watch. Trainings erfassen, Bereitschaft verstehen, Fortschritt sehen. Ohne Konto.',
		share: 'Schlichter, kostenloser Krafttraining-Tracker für iPhone und Apple Watch.',
		ldDescription:
			'Ein Trainingstracker fürs Krafttraining auf iPhone und Apple Watch, mit Trainingsbereitschaft, Smart Progression, Trainingsvorlagen und Anbindung an Apple Health.'
	},

	hero: {
		/** The badge over the headline. */
		badge: 'Kostenlos für iPhone und Apple Watch',
		title: ['Jede Wiederholung.', 'Am Handgelenk.'],
		alt: 'eassy auf der Apple Watch Ultra mitten im Training: Satz 2 Kurzhantel-Schrägbankdrücken wird gestartet, beendet und mit 10 Wiederholungen à 60 lb erfasst, dann startet der Pausen-Timer.',
		pricing: [
			'Kostenlos im App Store für iPhone und Apple Watch.',
			'Kein Konto. Deine Daten bleiben auf deinem iPhone.'
		]
	},

	highlights: {
		title: 'Das Wichtigste im Überblick.',
		label: 'Highlights',
		tablist: 'Highlights-Auswahl',
		play: 'Highlights-Galerie abspielen',
		pause: 'Highlights-Galerie pausieren',
		replay: 'Highlights-Galerie erneut abspielen',
		cards: {
			wrist: {
				name: 'Am Handgelenk erfassen',
				caption:
					'Jeden Satz am Handgelenk erfassen. Gewicht, Wiederholungen und Pause auf der Apple Watch, dazu {accent}.',
				accent: 'deine Herzfrequenz live',
				alt: 'Ein Sportler mitten im Kettlebell-Swing in einem schwarz-weißen Gym, am Handgelenk eine Apple Watch Ultra mit rotem Loop-Armband.'
			},
			readiness: {
				name: 'Trainingsbereitschaft',
				caption:
					'Die {accent} fasst Schlaf, HRV, Ruhepuls und deine jüngste Belastung zu einem täglichen Wert zusammen.',
				accent: 'Trainingsbereitschaft',
				alt: 'iPhone mit dem Heute-Bildschirm von eassy bei 83 % „Hohe Bereitschaft“, darunter Flüssigkeit und Trainingsbalance.'
			},
			workout: {
				name: 'Das ganze Training am Handgelenk',
				caption: 'Vorlage wählen, jeden Satz erfassen, Übersicht ansehen. {accent}.',
				accent: 'Das ganze Training läuft auf der Apple Watch',
				alt: 'Drei Bildschirme der Apple Watch Ultra aus einem eassy-Training: die Vorlagenliste, der nächste Satz Langhantel-Bankdrücken und die Übersicht nach dem Training.'
			},
			'next-set': {
				name: 'Nächster Satz',
				caption:
					'Dein nächster Satz wartet am Handgelenk, Gewicht und Wiederholungen schon eingetragen. {accent}.',
				accent: 'Ein Tippen, und er ist erfasst',
				alt: 'Ein Sportler stützt zwischen zwei Sätzen den Unterarm auf eine Langhantel, seine Apple Watch Ultra zeigt in eassy den nächsten Satz Langhantel-Bankdrücken.'
			},
			progression: {
				name: 'Smart Progression',
				caption:
					'{accent} schlägt kleine, sinnvolle Steigerungen bei Gewicht oder Wiederholungen vor, sobald du sie dir verdient hast.',
				accent: 'Smart Progression',
				alt: 'iPhone mit einem Vorschlag von Smart Progression: +5 lb beim vorgebeugten Langhantelrudern, 8 Wiederholungen mit 140 lb. Der erste Satz wird auf dem iPhone abgehakt und im selben Moment auf der Apple Watch Ultra daneben erfasst, wo der Pausen-Timer startet.'
			},
			effort: {
				name: 'Anstrengung',
				caption: 'Bewerte zum Schluss, wie hart es war. {accent}, zusammen mit dem Training.',
				accent: 'Deine Anstrengung wird in Apple Health gespeichert',
				alt: 'Zwei Apple Watch Ultra nach einem Training, einander zugewandt: die Auswahl „Anstrengung hinzufügen“ wechselt von 5 auf 7 und zurück auf 3, daneben die Trainingsübersicht mit der Taste „Anstrengung hinzufügen“.'
			},
			balance: {
				name: 'Trainingsbalance',
				caption:
					'Die {accent} zeigt dir, ob du im produktiven Bereich trainierst oder es übertreibst.',
				accent: 'Trainingsbalance',
				alt: 'iPhone mit einer Trainingsbalance von 0,88 im optimalen Bereich, daneben ein Sieben-Tage-Diagramm innerhalb des Optimalbands.'
			}
		}
	},

	closer: {
		title: 'Genauer hingesehen.',
		more: 'Mehr über eassy auf der Apple Watch',
		label: 'Momente eines Trainings',
		stops: {
			start: {
				label: 'Start',
				title: 'Das Training für heute wählen.',
				body: 'Deine Vorlagen kommen vom iPhone, Favoriten zuerst. Ein Tippen, und du trainierst, während das Handy in der Tasche bleibt.',
				alt: 'Die Vorlagenliste auf der Apple Watch Ultra scrollt: „Rücken & Bizeps“ und „Brust & Trizeps Kraft“ unter Favoriten.'
			},
			set: {
				label: 'Satz',
				title: 'Jeder Satz mit einem Tippen.',
				body: 'Der nächste Satz wartet mit Gewicht und Wiederholungen. Beides lässt sich am Handgelenk anpassen, dann als erledigt markieren.',
				alt: 'Ein Satz auf der Apple Watch Ultra: Kurzhantel-Schrägbankdrücken, Satz 2 mit 10 Wiederholungen à 60 lb, gestartet und bestätigt.'
			},
			rest: {
				label: 'Pause',
				title: 'Pausen auf die Sekunde.',
				body: 'Der Pausen-Timer startet, sobald ein Satz erfasst ist, direkt neben deiner Herzfrequenz.',
				alt: 'Auf der Apple Watch Ultra wird der Satz abgehakt und der Pausen-Timer beginnt zu zählen, daneben eine Herzfrequenz von 134.'
			},
			effort: {
				label: 'Anstrengung',
				title: 'Bewerte, wie hart es war.',
				body: 'Nach dem Training trägst du deine Anstrengung ein. Sie wird zusammen mit dem Training in Apple Health gespeichert.',
				alt: 'Die Auswahl „Anstrengung hinzufügen“ auf der Apple Watch Ultra wechselt von 5 auf 7 und zurück auf 3.'
			},
			summary: {
				label: 'Fertig',
				title: 'Sieh, was du geschafft hast.',
				body: 'Zeit, Energie, Übungen, Sätze und Volumen, sobald du fertig bist. Und das Training ist schon auf dem Weg zu deinem iPhone.',
				alt: 'Die Übersicht nach dem Training auf der Apple Watch Ultra scrollt durch Zeit, Energie, Übungen, Sätze und Volumen.'
			}
		}
	},

	atmosphere: {
		recovery: 'Erholung gehört zum Plan.',
		progress: 'Jeder Satz zählt für den nächsten.',
		close: 'Du trainierst. Den Rest macht eassy.'
	},

	readiness: {
		eyebrow: 'Trainingsbereitschaft',
		title: 'Trainiere so, wie du erholt bist.',
		lead: 'Manche Tage sind für eine neue Bestleistung da, andere fürs Halten. <strong>Die Trainingsbereitschaft macht aus deiner Erholung einen täglichen Wert</strong>, damit du vor dem ersten Satz weißt, was für ein Tag heute ist.',
		alt: 'Der Heute-Bildschirm von eassy auf dem iPhone bei 83 % „Hohe Bereitschaft“; die ⓘ-Taste öffnet die Stufen der Trainingsbereitschaft, von „Optimale Bereitschaft“ über 95 % bis „Geringe Bereitschaft“, und schließt sie wieder.',
		stat: 'Signale in einem Wert, jeden Tag',
		signals: [
			{
				name: 'Schlaf, HRV und Ruhepuls.',
				body: 'Aus Apple Health gelesen und mit deinem eigenen Normalwert der letzten Wochen verglichen, nicht mit einem Bevölkerungsdurchschnitt.'
			},
			{
				name: 'Jüngste Trainingsbelastung.',
				body: 'Was dir deine letzten Einheiten abverlangt haben, aus den Trainings, die du in eassy erfasst.'
			},
			{
				name: 'Der Plan passt sich an.',
				body: 'An einem Tag mit geringer Bereitschaft hält Smart Progression deine Ziele, statt dich weiter anzutreiben.'
			},
			{
				name: 'Kein Raten.',
				body: 'Solange der Verlauf für einen Vergleich nicht reicht, zeigt eassy an, dass deine Basis noch aufgebaut wird, statt einen Wert zu erfinden.'
			}
		],
		note: 'Die Bereitschaft braucht Zugriff auf Apple Health und funktioniert am besten mit der Apple Watch. Ohne beides erfasst und plant eassy dein Training trotzdem.'
	},

	progress: {
		eyebrow: 'Fortschritt',
		title: 'Kraft, die du ablesen kannst.',
		lead: 'Jeder erfasste Satz vervollständigt das Bild. <strong>eassy macht daraus den nächsten Schritt</strong>: mehr Gewicht, mehr Wiederholungen oder dasselbe noch einmal, bis du bereit bist.',
		features: {
			progression: {
				eyebrow: 'Smart Progression',
				title: 'Mehr Gewicht, wenn du es dir verdient hast.',
				body: 'Nach fünf erfassten Trainings schlägt eassy kleine, sinnvolle Steigerungen bei Gewicht oder Wiederholungen vor, ausgehend von dem, was du tatsächlich gehoben hast. Nach einer langen Pause oder an einem Tag mit geringer Bereitschaft bleibt es beim Bisherigen.',
				strong: 'Die Entscheidung liegt immer bei dir.',
				alt: 'Ein eassy-Training auf dem iPhone: vorgebeugtes Langhantelrudern mit 140 lb und einem Hinweis von Smart Progression, +5 lb, weil du dein Ziel beim letzten Mal erreicht hast; ein Tippen öffnet die Erklärung.'
			},
			balance: {
				eyebrow: 'Trainingsbalance',
				title: 'Wissen, wann du Gas gibst, hältst oder dich erholst.',
				body: 'Die Trainingsbalance vergleicht deine jüngste Belastung mit der, an die sich dein Körper gewöhnt hat, und zeigt, ob du bei „Optimal“, „Detraining“ oder erhöhtem Risiko liegst.',
				strong: 'Der Trend zählt, nicht der einzelne Tag.',
				alt: 'Der Trainingsbalance-Bildschirm auf dem iPhone: Ein Finger fährt Tag für Tag über das Sieben-Tage-Diagramm, von 1,17 hinauf auf 1,28 und hinunter auf 0,88 im Optimalband.'
			},
			trends: {
				eyebrow: 'Trends',
				title: 'Fortschritt ohne Ballast.',
				body: 'Belastung, Volumen, Dauer und Energie nach Woche, Monat oder Jahr, jeweils neben dem Zeitraum davor. Trainings aus Apple Health ergänzen den Rest.',
				strong: 'Das große Ganze im Blick.',
				alt: 'Der Trends-Bildschirm auf dem iPhone nach Monat: Volumen, Dauer, Energie und Trainingsbelastung werden nacheinander angetippt, das Diagramm baut sich jeweils im Vergleich zum Vormonat neu auf.'
			}
		}
	},

	stats: {
		title: ['Alles, was du fürs Training brauchst.', 'Nichts, was du nicht brauchst.'],
		atLeast: '{n}+',
		price: '0 €',
		templates: 'Trainingsvorlagen zum Loslegen',
		exercises: 'Übungen in der Bibliothek',
		free: 'für Download und Nutzung',
		accounts: 'Konten, die du anlegen musst'
	},

	privacy: {
		eyebrow: 'Datenschutz',
		title: 'Dein Training gehört dir.',
		lead: 'Kein Konto, keine Registrierung. <strong>Dein Trainingsverlauf, deine Vorlagen und dein Profil liegen auf deinem iPhone</strong>, nicht in einer eassy-Cloud, und wir erhalten nie eine Kopie. Apple Health wird nur mit deiner Erlaubnis gelesen, und die wenigen anonymen Nutzungsdaten, die die App sendet, enthalten nie deine Gesundheitsdaten oder die Namen deiner Trainings. Du kannst sie abschalten.',
		link: 'Datenschutzerklärung lesen'
	},

	faq: {
		title: 'Fragen? Antworten.',
		groups: [
			{
				title: 'Vor dem Download',
				items: [
					{ q: 'Was kostet eassy?', a: 'eassy kannst du kostenlos laden und nutzen.' },
					{
						q: 'Brauche ich eine Apple Watch?',
						a: 'Nein. eassy funktioniert vollständig auf dem iPhone. Mit der Apple Watch erfasst du dein Training am Handgelenk, und beide Geräte bleiben synchron.'
					},
					{
						q: 'Muss ich ein Konto anlegen?',
						a: 'Nein. Es gibt keine Registrierung und kein Konto.'
					}
				]
			},
			{
				title: 'Deine erste Woche',
				items: [
					{
						q: 'Was ist die Trainingsbereitschaft?',
						a: 'Ein täglicher Wert aus deiner jüngsten Trainingsbelastung, deinem Schlaf, deiner HRV und deinem Ruhepuls. Er zeigt, wie bereit du fürs Training bist.'
					},
					{
						q: 'Was ist die Trainingsbalance?',
						a: 'Sie vergleicht deine jüngste Trainingsbelastung mit der, an die sich dein Körper gewöhnt hat. So siehst du, ob du im produktiven Bereich trainierst oder es übertreibst.'
					},
					{
						q: 'Erhöht eassy meine Gewichte automatisch?',
						a: 'Smart Progression kann anhand deiner bisherigen Trainings kleine Steigerungen bei Gewicht oder Wiederholungen vorschlagen. Die Kontrolle behältst du.'
					},
					{
						q: 'Kann ich meine eigenen Trainingspläne nutzen?',
						a: 'Ja. Erstelle eigene Vorlagen, bearbeite Übungen, Sätze und Wiederholungen, baue Supersätze und nutze sie bei jedem Training wieder.'
					}
				]
			},
			{
				title: 'Deine Daten',
				items: [
					{
						q: 'Funktioniert eassy mit Apple Health?',
						a: 'Ja. eassy kann Trainings importieren und freigegebene Gesundheitsdaten für Funktionen wie Trainingsbereitschaft, Herzfrequenzdiagramme und Trainingsbalance nutzen.'
					},
					{
						q: 'Wo werden meine Daten gespeichert?',
						a: 'Deine Trainings- und Gesundheitsdaten bleiben auf deinem Gerät. eassy braucht weder Cloudspeicher noch ein Konto.'
					}
				]
			}
		],
		more: 'Noch etwas? <a href="{support}">Zum Support</a>.'
	},

	cta: {
		/** The giant link to the App Store: at rest, then on hover. */
		big: ['Hol dir eassy', 'Kostenlos'],
		title: ['Weniger App.', 'Mehr Training.'],
		lead: 'Kostenlos im App Store für iPhone und Apple Watch.',
		meta: 'Kein Konto. Deine Daten bleiben auf deinem iPhone.'
	}
};
