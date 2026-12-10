<script module lang="ts">
	/** The page's head tags; the body below is the page itself. */
	export const meta = {
		title: "Support — eassy",
		description:
			"Hilfe zu eassy: Synchronisierung mit Apple Health, Apple Watch, Live-Aktivitäten, Trainingsbereitschaft, Trainingsbalance, Smart Progression und wo deine Trainingsdaten liegen.",
		ogDescription:
			"Antworten auf häufige Fragen zu eassy und so erreichst du uns: Apple Health, Apple Watch, Live-Aktivitäten, Trainingswerte und deine Daten."
	};
</script>

<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { href } from '$lib/i18n';
</script>

<h1>Support</h1>

<p>
	Funktioniert etwas nicht oder anders als erwartet? Schreib an
	<a href="mailto:info@eassy.app">info@eassy.app</a>. Jede Mail liest ein Mensch, und meist antworten wir
	innerhalb von ein, zwei Werktagen.
</p>

<p>
	Die meisten Fragen drehen sich um dieselben paar Themen. Vielleicht geht es schneller, wenn du
	zuerst unten nachschaust.
</p>

<ul class="toc">
	<li><a href="#contacting-us">Kontakt</a></li>
	<li><a href="#apple-health">Apple Health synchronisiert nicht</a></li>
	<li><a href="#apple-watch">Meine Apple Watch zeigt das Training nicht an</a></li>
	<li><a href="#live-activity">Sperrbildschirm oder Dynamic Island zeigen mein Training nicht an</a></li>
	<li><a href="#readiness">Die Trainingsbereitschaft zeigt „Deine Basis wird aufgebaut“</a></li>
	<li><a href="#training-balance">Die Trainingsbalance zeigt „Keine Daten“</a></li>
	<li><a href="#smart-progression">Smart Progression passt meine Gewichte nicht an</a></li>
	<li><a href="#interrupted-workout">Mein Training wurde unterbrochen</a></li>
	<li><a href="#your-data">Wo deine Daten gespeichert sind</a></li>
	<li><a href="#settings">Einheiten, Wochenbeginn und Sprache</a></li>
	<li><a href="#analytics">Nutzungsanalyse ausschalten</a></li>
	<li><a href="#requirements">Voraussetzungen</a></li>
	<li><a href="#bugs-and-requests">Fehler melden oder Funktionen vorschlagen</a></li>
</ul>

<h2 id="contacting-us">Kontakt</h2>

<p>Schreib an <a href="mailto:info@eassy.app">info@eassy.app</a>.</p>

<p>Wenn du ein Problem meldest, hilft es uns sehr, wenn du Folgendes mitschickst:</p>

<ul>
	<li>was du erwartet hast und was stattdessen passiert ist;</li>
	<li>dein iPhone-Modell und deine iOS-Version, bei Bedarf auch dein Apple-Watch-Modell;</li>
	<li>
		die eassy-Version: Unter <strong>Du</strong> → <strong>Deine Geräte</strong> →
		<strong>Apple Watch</strong> siehst du die Version der App und auch die der Watch-App;
	</li>
	<li>ungefähr, wann es passiert ist, und ob es jedes Mal oder nur ab und zu auftritt;</li>
	<li>einen Screenshot oder eine Bildschirmaufnahme, wenn das Problem sichtbar ist.</li>
</ul>

<p>
	Bitte schick keine Screenshots von Dingen, die du als privat betrachtest. Für die meisten
	Probleme brauchen wir deine Gesundheitsdaten nicht.
</p>

<h2 id="apple-health">Apple Health synchronisiert nicht</h2>

<p>
	Berechtigungen für Apple Health werden pro Datentyp erteilt, und iOS verrät Apps nicht, welche du
	abgelehnt hast. Wenn Trainings, Herzfrequenz, Schlaf oder Körpermaße zu fehlen scheinen, prüf,
	was eassy tatsächlich lesen darf:
</p>

<p>
	Öffne die App <strong>Health</strong>, dann <strong>Teilen</strong> → <strong>Apps und Dienste</strong>
	→ <strong>eassy</strong>, und aktiviere die Kategorien, die eassy nutzen soll.
</p>

<p>
	Was oft überrascht: Erteilst du den Zugriff später, wird nicht sofort alles nachgeladen. eassy
	importiert Trainings beim Öffnen der App und im Hintergrund. Gib ihr also ein, zwei Starts Zeit.
</p>

<p>
	Funktionen, die auf Health angewiesen sind, bleiben ohne den Zugriff stumm: Die
	Trainingsbereitschaft braucht Schlaf, Herzfrequenzvariabilität und Ruhepuls, die Trainingsbalance
	braucht Trainings mit Herzfrequenzdaten.
</p>

<h2 id="apple-watch">Meine Apple Watch zeigt das Training nicht an</h2>

<ul>
	<li>Prüf in der Watch-App auf deinem iPhone, ob die eassy-App auf der Watch installiert ist.</li>
	<li>
		Lass beim Starten eines Trainings beide Geräte entsperrt und in der Nähe, damit die erste
		Verbindung zustande kommt.
	</li>
	<li>
		Sind sich Watch und iPhone uneins, was gerade läuft, bringt das Beenden des Trainings auf einem
		der beiden Geräte sie wieder in Einklang.
	</li>
</ul>

<p>
	Herzfrequenz und Kalorien, die die Watch misst, werden beim Beenden in das Training übernommen.
	Sie erscheinen daher womöglich erst einen Moment nach dem Tippen auf „Beenden“.
</p>

<h2 id="live-activity">Sperrbildschirm oder Dynamic Island zeigen mein Training nicht an</h2>

<p>
	Live-Aktivitäten brauchen die Erlaubnis für Mitteilungen. Öffne <strong>Einstellungen</strong> →
	<strong>Mitteilungen</strong> → <strong>eassy</strong> und prüf, ob <strong>Live-Aktivitäten</strong>
	erlaubt sind.
</p>

<p>
	Ein Fokus, der Stromsparmodus oder ein Trainingsstart am Handgelenk bei gesperrtem iPhone können
	die Anzeige verzögern. Spätestens beim nächsten Entsperren sollte sie nachziehen.
</p>

<h2 id="readiness">Die Trainingsbereitschaft zeigt „Deine Basis wird aufgebaut“</h2>

<p>
	Nach einer Neuinstallation ist das normal, und es ist Absicht. Die Trainingsbereitschaft
	vergleicht den heutigen Tag mit <em>deinem</em> Normalwert, also deinem eigenen Schlaf, deiner
	Herzfrequenzvariabilität und deinem Ruhepuls der letzten Wochen, nicht mit einem
	Bevölkerungsdurchschnitt.
</p>

<p>
	Solange der Verlauf für einen aussagekräftigen Vergleich nicht reicht, zeigt eassy den Lernstatus,
	statt einen Wert zu erfinden. Erfasse weiter deine Trainings und trag die Watch nachts, dann füllt
	sich das.
</p>

<h2 id="training-balance">Die Trainingsbalance zeigt „Keine Daten“</h2>

<p>
	Die Trainingsbalance vergleicht deine jüngste Trainingsbelastung mit der längerfristigen
	Belastung, an die sich dein Körper gewöhnt hat. Dafür braucht sie einen Trainingsverlauf. Reicht
	der nicht, zeigt sie <strong>Keine Daten</strong> statt eines erfundenen Werts von 0,00.
</p>

<p>
	Solange sich die längerfristige Basis noch aufbaut, wird der Wert angezeigt, aber als vorläufig
	markiert. Ruhetage bringen nichts durcheinander: Sie senken nur das Verhältnis, und genau darum
	geht es.
</p>

<h2 id="smart-progression">Smart Progression passt meine Gewichte nicht an</h2>

<p>Dafür kann es ein paar Gründe geben:</p>

<ul>
	<li>
		<strong>Lernphase.</strong> Smart Progression ändert erst dann Ziele, wenn du
		<strong>fünf Trainings in eassy</strong> erfasst hast. Aus Apple Health importierte Trainings
		zählen nicht dazu, nur Einheiten, die du tatsächlich in der App erfasst hast.
	</li>
	<li>
		<strong>Auf „Keine“ gestellt.</strong> Sieh unter <strong>Du</strong> →
		<strong>Trainingsprofil</strong> → <strong>Smart Progression</strong> nach.
	</li>
	<li>
		<strong>Geringe Bereitschaft.</strong> An einem Tag mit geringer Bereitschaft hält die
		Berechnung deine Ziele bewusst, statt dich weiter anzutreiben.
	</li>
	<li>
		<strong>Eine lange Pause.</strong> Nach mehreren Wochen ohne Training behält sie dein
		bisheriges Ziel bei, statt die Pause als „jetzt stärker“ zu deuten.
	</li>
	<li>
		<strong>Manche Übungen steigern sich nie automatisch.</strong> Mobilitäts- und
		Sprungübungen bestimmst du selbst, so ist es gewollt.
	</li>
</ul>

<p>
	Wenn sie etwas anpasst, trägt der geänderte Wert eine kleine grüne Markierung. Tippst du darauf,
	erfährst du genau, warum sich das Ziel geändert hat.
</p>

<h2 id="interrupted-workout">Mein Training wurde unterbrochen</h2>

<p>
	Wird eassy geschlossen, stürzt ab oder startet dein iPhone mitten im Training neu, stellt die App
	beim nächsten Öffnen die Einheit dort wieder her, wo du aufgehört hast, samt bereits erfasster
	Sätze. Du musst nicht von vorn anfangen.
</p>

<p>
	Die Wiederherstellungsdaten werden bewusst nur kurz aufbewahrt. Stell die Einheit also noch am
	selben Tag wieder her, nicht erst Tage später.
</p>

<h2 id="your-data">Wo deine Daten gespeichert sind</h2>

<p>
	eassy braucht kein Konto. Dein Trainingsverlauf, deine Vorlagen und dein Profil liegen
	<strong>auf deinem iPhone</strong>, nicht in einem eassy-Cloud-Konto und auch nicht in iCloud oder
	CloudKit.
</p>

<p>Das hat eine wichtige Folge, die du kennen solltest, bevor es darauf ankommt:</p>

<ul>
	<li>
		Wenn du die App löschst oder das Gerät verlierst, können diese Daten verloren gehen. Und weil
		wir nie eine Kopie erhalten, können wir sie nicht für dich wiederherstellen;
	</li>
	<li>
		ein verschlüsseltes iPhone-Backup (iCloud-Backup oder Backup auf einem Computer) ist der Weg,
		sie über Geräte hinweg zu erhalten.
	</li>
</ul>

<p>
	Trainings, die du in Apple Health geschrieben hast, bleiben in jedem Fall in Apple Health und
	werden dort verwaltet.
</p>

<h2 id="settings">Einheiten, Wochenbeginn und Sprache</h2>

<p>
	Gewichts- und Distanzeinheiten sowie den ersten Tag deiner Woche findest du im Bereich
	<strong>Du</strong>. Die Gewichtseinheit lässt sich außerdem für einzelne Übungen abweichend
	festlegen.
</p>

<p>
	eassy gibt es auf Englisch, Ukrainisch, Deutsch, Französisch, Spanisch und Portugiesisch
	(Portugal), und die App folgt der Sprache deines iPhone. Ändern kannst du sie unter
	<strong>Du</strong> → <strong>Sprache</strong>.
</p>

<h2 id="analytics">Nutzungsanalyse ausschalten</h2>

<p>
	eassy erfasst in geringem Umfang anonyme Nutzungsdaten, etwa welche Funktionen genutzt werden, und
	zusammenfassende Werte wie die Dauer eines Trainings, damit wir die App verbessern können. Deine Apple-Health-Daten, Körpermaße oder die Namen deiner
	Trainings sind nie darin enthalten.
</p>

<p>
	Du kannst das jederzeit unter <strong>Du</strong> → <strong>Datenschutz</strong> →
	<strong>Nutzungsanalyse</strong> ausschalten. Keine Funktion der App hängt davon ab. In der
	<a href={href('/privacy-policy')}>Datenschutzerklärung</a> steht genau, was erfasst wird und was nicht.
</p>

<h2 id="requirements">Voraussetzungen</h2>

<ul>
	<li>iPhone mit iOS 26.4 oder neuer.</li>
	<li>Apple Watch mit watchOS 26.4 oder neuer, für die Watch-App.</li>
	<li>Apple Health für Bereitschaft, Herzfrequenz und Trainingsbelastung. Optional.</li>
	<li>
		Manche Coaching-Texte, die die KI auf dem Gerät erstellt, setzen ein Gerät mit Apple
		Intelligence voraus. Wo das fehlt, zeigt eassy stattdessen vorformulierte Texte und nicht
		einfach nichts.
	</li>
</ul>

<h2 id="bugs-and-requests">Fehler melden oder Funktionen vorschlagen</h2>

<p>
	Beides geht an <a href="mailto:info@eassy.app">info@eassy.app</a>. Funktionswünsche lesen wir
	wirklich. Eine gute Beschreibung des Trainingsproblems, das du lösen willst, hilft uns viel mehr als
	ein Lösungsvorschlag.
</p>

<p>
	Wenn dir eassy nützt, hilft eine Bewertung im
	<a href={APP_STORE_URL} rel="noopener noreferrer">App Store</a> mehr, als du denkst.
</p>

<p>
	Siehe auch die <a href={href('/privacy-policy')}>Datenschutzerklärung</a> und die
	<a href={href('/terms-and-conditions')}>Nutzungsbedingungen</a>.
</p>
