/**
 * The Feature landings' copy in German, translated from en-features.ts
 * (docs/translation.md). Part of `de`, as `features`.
 */
export default {
	/** The tiles linking the Feature landings to each other. */
	more: 'Mehr von eassy.',
	open: 'Mehr erfahren',
	watchSummary: 'Jeden Satz, jede Pause und deine Herzfrequenz am Handgelenk erfassen.',

	readiness: {
		meta: {
			title: 'Trainingsbereitschaft: täglicher Erholungswert aus HRV und Schlaf — eassy',
			description:
				'Die Trainingsbereitschaft macht aus Schlaf, HRV, Ruhepuls und deiner jüngsten Trainingsbelastung einen täglichen Wert, gemessen an deinem eigenen Normalwert der letzten 28 Tage. Kostenlos für iPhone und Apple Watch.',
			ldDescription:
				'Eine Krafttraining-App für iPhone und Apple Watch mit Trainingsbereitschaft, einem täglichen Erholungswert aus Schlaf, HRV, Ruhepuls und Trainingsbelastung.'
		},
		name: 'Trainingsbereitschaft',
		link: 'Mehr zur Trainingsbereitschaft',
		summary: 'Ein täglicher Wert aus Schlaf, HRV, Ruhepuls und Trainingsbelastung.',
		eyebrow: 'Trainingsbereitschaft',
		title: 'Vor dem ersten Satz wissen, wie erholt du bist.',
		lead: 'Jeden Morgen liest eassy Schlaf, HRV und Ruhepuls aus Apple Health, bezieht ein, was dir deine letzten Trainings abverlangt haben, und <strong>macht daraus einen Wert von 0 bis 100 %</strong>.',
		points: [
			{
				title: 'Vier Signale, ein Wert.',
				body: 'Schlaf, Herzfrequenzvariabilität, Ruhepuls und Trainingsbelastung werden einzeln bewertet und dann zu der Zahl zusammengeführt, die du siehst.'
			},
			{
				title: 'An dir gemessen.',
				body: 'Jedes Signal wird mit deinen eigenen letzten 28 Tagen verglichen, nicht mit einem Bevölkerungsdurchschnitt. Ein für dich normaler Tag gilt auch als normal.'
			},
			{
				title: 'Ein echtes Problem zählt.',
				body: 'Eine kurze Nacht oder eine deutlich härtere Woche drückt den Wert, auch wenn alles andere gut aussieht. Sie geht nicht im Durchschnitt unter.'
			},
			{
				title: 'Sie verändert den Plan.',
				body: 'Steht deine Bereitschaft auf „Mäßig“, schlägt Smart Progression nur den kleinsten Schritt nach oben vor. Bei „Gering“ oder „Schlecht“ bleiben deine Ziele, wie sie sind.'
			},
			{
				title: 'Keine erfundenen Zahlen.',
				body: 'Solange es nicht genug Verlauf zum Vergleichen gibt, zeigt eassy keinen Wert, sondern dass dein Normalwert noch ermittelt wird.'
			}
		],
		table: {
			title: 'Fünf Stufen.',
			intro: 'Die Stufe gibt den Ton für den Tag vor. Sie ist ein Richtwert, keine Vorschrift: Du kannst jedes Training starten.',
			columns: ['Stufe', 'Wert', 'Was sie bedeutet'],
			rows: [
				['Optimal', 'über 95 %', 'Deine Erholung ist außergewöhnlich gut. Ein guter Tag für eine fordernde Einheit oder eine neue Bestleistung.'],
				['Hoch', '75 % bis 94 %', 'Gut erholt und bereit für deine geplante Einheit, auch mit mittlerer bis hoher Intensität.'],
				['Mäßig', '50 % bis 74 %', 'Du kannst trainieren, bleib aber im gewohnten Umfang und setz auf kontrollierte, saubere Arbeit.'],
				['Gering', '25 % bis 49 %', 'Deine Erholung hinkt hinterher. Halte es heute leicht: Mobilität, lockeres Ausdauertraining, Technik oder aktive Erholung.'],
				['Schlecht', 'unter 25 %', 'Die Ermüdung ist hoch. Ruhe oder sehr leichte Bewegung ist heute die bessere Wahl.']
			]
		},
		note: 'Die Trainingsbereitschaft ist ein Richtwert, keine Diagnose. Sie braucht Zugriff auf Apple Health und funktioniert am besten mit der Apple Watch. Deine Daten zu Schlaf, HRV und Herzfrequenz verlassen dein iPhone nie.',
		faq: [
			{
				q: 'Was ist ein guter Wert bei der Trainingsbereitschaft?',
				a: '„Hoch“ und „Optimal“, ab 75 %, heißen: Du bist gut erholt. „Mäßig“ ist ein ganz normaler Trainingstag. „Gering“ und „Schlecht“, unter 50 %, sind Tage, an denen du es leicht angehst.'
			},
			{
				q: 'Brauche ich eine Apple Watch?',
				a: 'Mit ihr funktioniert es am besten. HRV und Ruhepuls kommen aus Apple Health, und aufgezeichnet werden sie nachts von der Apple Watch. Ohne diese Werte erfasst und plant eassy dein Training trotzdem.'
			},
			{
				q: 'Wann bekomme ich meinen ersten Wert?',
				a: 'Sobald eassy genug von deinem Verlauf zum Vergleichen hat. Bis dahin zeigt die App an, dass dein Normalwert noch ermittelt wird. Je mehr Nächte und Trainings schon in Apple Health liegen, desto früher ist es so weit.'
			},
			{
				q: 'Werden meine Gesundheitsdaten geteilt?',
				a: 'Nein. Schlaf, HRV und Herzfrequenz werden auf deinem iPhone gelesen und verlassen es nie. Es gibt kein Konto und keine Kopie auf einem Server.'
			},
			{
				q: 'Was unterscheidet sie von der Trainingsbalance?',
				a: 'Bei der Trainingsbereitschaft geht es um heute: wie erholt du bist. Bei der Trainingsbalance geht es um den Trend: wie deine letzte Trainingswoche im Vergleich zu den sechs davor aussieht.'
			}
		]
	},

	progression: {
		meta: {
			title: 'App für Progressive Overload: Smart Progression — eassy',
			description:
				'Smart Progression schlägt kleine Steigerungen bei Gewicht oder Wiederholungen vor, sobald du sie dir verdient hast, ausgehend von dem, was du tatsächlich gehoben hast. Fünf Stufen, und nach einer Pause oder an einem Tag mit geringer Bereitschaft bleibt es beim Bisherigen. Kostenlos für iPhone und Apple Watch.',
			ldDescription:
				'Eine Krafttraining-App für iPhone und Apple Watch mit Smart Progression, die Progressive Overload umsetzt und deine nächsten Gewichte und Wiederholungen aus deinen erfassten Trainings festlegt.'
		},
		name: 'Smart Progression',
		link: 'Mehr zu Smart Progression',
		summary: 'Dein nächstes Gewicht, deine nächste Wiederholung, aus dem, was du wirklich gehoben hast.',
		eyebrow: 'Smart Progression',
		title: 'Progressive Overload, für dich ausgerechnet.',
		lead: 'Stärker wirst du, indem du mit der Zeit ein bisschen mehr schaffst. <strong>Smart Progression legt deine nächsten Gewichte und Wiederholungen nach dem fest, was du tatsächlich gehoben hast</strong>, damit jedes Training mit einem Ziel beginnt, das du dir verdient hast.',
		points: [
			{
				title: 'Erst lernen, dann vorschlagen.',
				body: 'Bei deinen ersten fünf in eassy erfassten Trainings schaut Smart Progression nur zu. Aus Apple Health importierte Trainings zählen dabei nicht mit.'
			},
			{
				title: 'Bereit, wenn du startest.',
				body: 'Startest du ein Training aus einer Vorlage, zeigt der erste Satz schon das neue Ziel. Ein kleines ▲ markiert, was sich geändert hat, und ein Tippen erklärt, warum.'
			},
			{
				title: 'Jede Übung in ihrem Tempo.',
				body: 'Schwere Grundübungen steigen langsamer, und das Ziel muss erreicht sein. Isolationsübungen machen einen sanfteren Schritt, Grundübungen mit Kurzhanteln steigern erst die Wiederholungen und dann das Gewicht, und Mobilitätsübungen werden gar nicht gesteigert.'
			},
			{
				title: 'Halten gehört dazu.',
				body: 'Nach einer Pause von mehreren Wochen behält Smart Progression dein letztes Ziel, statt anzunehmen, dass du stärker geworden bist. Ist deine Bereitschaft „Mäßig“, gibt es nur den kleinsten Schritt, bei „Gering“ oder „Schlecht“ bleibt alles beim Alten.'
			},
			{
				title: 'Du entscheidest.',
				body: 'Jeden Vorschlag kannst du direkt am Satz ändern, bevor du hebst.'
			}
		],
		table: {
			title: 'Fünf Stufen.',
			intro: 'Wie stark gesteigert wird, wählst du im Trainingsprofil. Voreingestellt ist „Standard“.',
			columns: ['Stufe', 'Alle 2 Wochen', 'Ideal für'],
			rows: [
				['Keine', '0 %', 'Keine automatische Progression. Gewichte und Wiederholungen bleiben, wo du sie gesetzt hast, für Technikarbeit oder eine Erhaltungsphase.'],
				['Niedrig', '+2 %', 'Sanfte, schrittweise Progression. Eine sichere Wahl für Anfänger oder den Wiedereinstieg nach einer Pause.'],
				['Standard', '+5 %', 'Ausgewogene Progression für die meisten Ziele, ob Kraft, Muskelaufbau oder allgemeine Fitness, ohne zu übertreiben.'],
				['Hoch', '+8 %', 'Schnellere, anspruchsvollere Progression für Erfahrene, die zügiger zulegen wollen.'],
				['Extrem', '+10 %', 'Aggressive Progression für Erfahrene mit ehrgeizigen Zielen, die hohe Belastung verkraften.']
			]
		},
		note: '',
		faq: [
			{
				q: 'Was ist Progressive Overload?',
				a: 'Deinen Muskeln mit der Zeit etwas mehr abverlangen, mit mehr Gewicht, Wiederholungen oder Sätzen, damit sie sich weiter anpassen. Smart Progression übernimmt die Buchführung, schaut, was du beim letzten Mal gehoben hast, und legt den nächsten Schritt fest.'
			},
			{
				q: 'Wie viel kommt drauf?',
				a: 'Bei „Standard“ im Schnitt etwa 5 % alle zwei Wochen. Schwere Grundübungen steigen langsamer als Isolationsübungen, und bei Kurzhantelübungen kommen erst Wiederholungen, dann Gewicht dazu.'
			},
			{
				q: 'Warum ist mein Gewicht nicht gestiegen?',
				a: 'Smart Progression steigert nur, wenn du dein Ziel beim letzten Mal erreicht hast. Außerdem bleibt es beim Bisherigen nach einer Pause von mehreren Wochen, an einem Tag mit geringer Bereitschaft und in deinen ersten fünf Trainings, solange Smart Progression noch lernt.'
			},
			{
				q: 'Kann ich es ausschalten?',
				a: 'Ja. Stell Smart Progression im Trainingsprofil auf „Keine“, dann bleiben Gewichte und Wiederholungen genau da, wo du sie gesetzt hast.'
			},
			{
				q: 'Ist es kostenlos?',
				a: 'Ja. Jede Stufe ist kostenlos, für alle.'
			}
		]
	},

	balance: {
		meta: {
			title: 'Trainingsbalance: Acute:Chronic Workload Ratio deiner Trainingsbelastung — eassy',
			description:
				'Die Trainingsbalance vergleicht deine Trainingsbelastung der letzten 7 Tage mit der der letzten 42, die Acute:Chronic Workload Ratio, und zeigt, ob du bei „Optimal“, „Detraining“ oder erhöhtem Risiko liegst. Kostenlos für iPhone und Apple Watch.',
			ldDescription:
				'Eine Krafttraining-App für iPhone und Apple Watch mit Trainingsbalance, die die Acute:Chronic Workload Ratio deiner Trainingsbelastung verfolgt.'
		},
		name: 'Trainingsbalance',
		link: 'Mehr zur Trainingsbalance',
		summary: 'Deine letzte Trainingswoche im Vergleich zu den sechs Wochen davor.',
		eyebrow: 'Trainingsbalance',
		title: 'Steigere dich so schnell, wie dein Körper mitkommt.',
		lead: 'Die Trainingsbalance vergleicht deine Trainingsbelastung der letzten Woche mit der, an die sich dein Körper in den sechs Wochen davor gewöhnt hat. <strong>Das Verhältnis zeigt, ob du aufbaust, hältst oder dich übernimmst</strong>.',
		points: [
			{
				title: 'Akut gegen chronisch.',
				body: 'Deine akute Belastung ist ein 7-Tage-Durchschnitt, deine chronische ein 42-Tage-Durchschnitt, wobei jüngere Tage stärker zählen. Die Trainingsbalance teilt das eine durch das andere.'
			},
			{
				title: 'Anstrengung beim Krafttraining.',
				body: 'Die Belastung eines Krafttrainings ist seine Dauer in Minuten mal die Anstrengung, die du danach bewertest. Beim Heben steigt die Herzfrequenz kaum, eine harte Einheit sähe damit leicht aus.'
			},
			{
				title: 'Herzfrequenz beim Cardio.',
				body: 'Läufe, Radfahrten und anderes Cardio werden nach den Minuten bewertet, die du in jeder deiner Herzfrequenzzonen verbracht hast, gelesen aus Apple Health.'
			},
			{
				title: 'Der Trend zählt, nicht der Tag.',
				body: 'Ein hoher Wert kann ein bewusst harter Block sein, mehrere hintereinander verdienen Aufmerksamkeit. Das Diagramm zeigt 7 Tage, 4 Wochen oder 6 Monate.'
			},
			{
				title: 'Ehrlich ab dem ersten Tag.',
				body: 'Solange sich die 42-Tage-Basis noch füllt, zeigt eassy den Wert, markiert ihn aber als „im Aufbau“, und zeigt „Keine Daten“ statt einer erfundenen 0,00.'
			}
		],
		table: {
			title: 'Vier Zonen.',
			intro: 'TL-Verhältnis = ATL / CTL: akute Trainingsbelastung geteilt durch chronische Trainingsbelastung. Wo es landet, bestimmt die Zone.',
			columns: ['Zone', 'Verhältnis', 'Was sie bedeutet'],
			rows: [
				['Hohes Risiko', 'über 1,50', 'Deine jüngste Belastung liegt deutlich über deiner Basis. Das kann ein bewusst harter Block sein, aber hältst du das ohne Erholung durch, steigt das Risiko einer Überlastung.'],
				['Mittleres Risiko', '1,30 bis 1,50', 'Du trainierst über deinem üblichen Bereich. Eine kurze Überlastung kann helfen. Achte auf deine Erholung und bleib nicht tagelang hier.'],
				['Optimal', '0,80 bis 1,30', 'Der ideale Bereich: ein solides Gleichgewicht aus Belastung und Erholung, das Fortschritt unterstützt.'],
				['Detraining', 'unter 0,80', 'Deine jüngste Belastung liegt unter deiner Basis. Zur Erholung in Ordnung, über längere Zeit kostet es aber nach und nach Fitness.']
			]
		},
		note: 'Die Trainingsbalance beschreibt deine Trainingsbelastung, Verletzungen sagt sie nicht voraus. Sie braucht Zugriff auf Apple Health, um deine Trainings und deine Herzfrequenz zu lesen, und diese Daten verlassen dein iPhone nie.',
		faq: [
			{
				q: 'Was ist die Acute:Chronic Workload Ratio?',
				a: 'Deine jüngste Trainingsbelastung geteilt durch deine längerfristige. In eassy ist die akute Belastung ein 7-Tage-Durchschnitt und die chronische ein 42-Tage-Durchschnitt. Zwischen 0,80 und 1,30 trainierst du in einem Tempo, an das dein Körper gewöhnt ist.'
			},
			{
				q: 'Was ist eine gute Trainingsbalance?',
				a: 'Zwischen 0,80 und 1,30, in der Zone „Optimal“. Über 1,30 steigerst du schneller als sonst, unter 0,80 machst du weniger, als dein Körper gewohnt ist.'
			},
			{
				q: 'Wie wird die Belastung beim Krafttraining berechnet?',
				a: 'Dauer des Trainings in Minuten mal die Anstrengung der Einheit, die du danach bewertest. Ein Training ohne Bewertung zählt trotzdem, dann mit einem mittleren Wert.'
			},
			{
				q: 'Wann ist der Wert genau?',
				a: 'Der chronische Durchschnitt umfasst 42 Tage, deshalb pendelt sich das Bild in etwa sechs Wochen ein. Bis dahin markiert eassy die Basis als „im Aufbau“.'
			},
			{
				q: 'Was unterscheidet sie von der Trainingsbereitschaft?',
				a: 'Bei der Trainingsbalance geht es um deine Belastung über Wochen. Bei der Trainingsbereitschaft geht es um heute: wie erholt du bist, aus Schlaf, HRV, Ruhepuls und eben dieser Belastung.'
			}
		]
	}
};
