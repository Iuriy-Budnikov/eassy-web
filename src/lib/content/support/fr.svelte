<script module lang="ts">
	/** The page's head tags; the body below is the page itself. */
	export const meta = {
		title: "Assistance — eassy",
		description:
			"L’aide d’eassy : synchronisation Apple Santé, Apple Watch, Activités en direct, forme d’entraînement, équilibre d’entraînement, progression intelligente et stockage de tes données.",
		ogDescription:
			"Réponses aux questions fréquentes sur eassy et comment nous joindre : Apple Santé, Apple Watch, Activités en direct, indicateurs d’entraînement et tes données."
	};
</script>

<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { href } from '$lib/i18n';
</script>

<h1>Assistance</h1>

<p>
	Quelque chose ne marche pas, ou pas comme tu t’y attendais ? Écris à
	<a href="mailto:info@eassy.app">info@eassy.app</a> : une vraie personne te lira. Nous répondons
	en général sous deux ou trois jours ouvrés.
</p>

<p>
	La plupart des questions qu’on nous pose portent sur quelques sujets récurrents : la réponse se
	trouve peut-être déjà ci-dessous.
</p>

<ul class="toc">
	<li><a href="#contacting-us">Nous contacter</a></li>
	<li><a href="#apple-health">Apple Santé ne se synchronise pas</a></li>
	<li><a href="#apple-watch">Mon Apple Watch n’affiche pas la séance</a></li>
	<li><a href="#live-activity">L’écran verrouillé ou la Dynamic Island n’affiche pas ma séance</a></li>
	<li><a href="#readiness">La forme d’entraînement affiche « Construction de ta base »</a></li>
	<li><a href="#training-balance">L’équilibre d’entraînement affiche « Aucune donnée »</a></li>
	<li><a href="#smart-progression">La progression intelligente n’ajuste pas mes charges</a></li>
	<li><a href="#interrupted-workout">Ma séance a été interrompue</a></li>
	<li><a href="#your-data">Où sont stockées tes données</a></li>
	<li><a href="#settings">Unités, début de semaine et langue</a></li>
	<li><a href="#analytics">Désactiver les statistiques d’utilisation</a></li>
	<li><a href="#requirements">Configuration requise</a></li>
	<li><a href="#bugs-and-requests">Signaler un bug ou proposer une fonctionnalité</a></li>
</ul>

<h2 id="contacting-us">Nous contacter</h2>

<p>Écris à <a href="mailto:info@eassy.app">info@eassy.app</a>.</p>

<p>Si tu signales un problème, indique-nous si possible :</p>

<ul>
	<li>ce que tu attendais, et ce qui s’est passé à la place ;</li>
	<li>ton modèle d’iPhone et ta version d’iOS, et ton modèle d’Apple Watch si elle est concernée ;</li>
	<li>
		la version d’eassy : <strong>Toi</strong> → <strong>Tes appareils</strong> →
		<strong>Apple Watch</strong> affiche la version de l’app, ainsi que celle de l’app sur la montre ;
	</li>
	<li>à peu près quand c’est arrivé, et si ça se produit à chaque fois ou de temps en temps ;</li>
	<li>une capture ou un enregistrement d’écran, si le problème est visible.</li>
</ul>

<p>
	N’envoie pas de captures de ce que tu considères comme privé : nous n’avons pas besoin de tes
	données de santé pour étudier la plupart des problèmes.
</p>

<h2 id="apple-health">Apple Santé ne se synchronise pas</h2>

<p>
	Les autorisations Apple Santé s’accordent type de données par type de données, et iOS n’indique
	pas aux apps celles que tu as refusées. Si des séances, la fréquence cardiaque, le sommeil ou des
	mesures corporelles semblent manquer, vérifie ce qu’eassy a réellement le droit de lire :
</p>

<p>
	Ouvre l’app <strong>Santé</strong>, puis <strong>Partage</strong> → <strong>Apps et services</strong>
	→ <strong>eassy</strong>, et active les catégories que tu veux qu’eassy utilise.
</p>

<p>
	Une surprise fréquente : accorder l’accès après coup ne récupère pas tout l’historique
	instantanément. eassy importe les séances à l’ouverture de l’app et en arrière-plan, alors
	laisse-lui un ou deux lancements.
</p>

<p>
	Sans Apple Santé, les fonctions qui en dépendent restent muettes : la forme d’entraînement a besoin
	du sommeil, de la variabilité de la fréquence cardiaque et de la fréquence cardiaque au repos, et
	l’équilibre d’entraînement a besoin de séances avec des données de fréquence cardiaque.
</p>

<h2 id="apple-watch">Mon Apple Watch n’affiche pas la séance</h2>

<ul>
	<li>Vérifie que l’app eassy est installée sur la montre, dans l’app Watch de ton iPhone.</li>
	<li>
		Garde les deux appareils déverrouillés et proches l’un de l’autre au lancement d’une séance,
		pour que la première connexion puisse s’établir.
	</li>
	<li>
		Si la montre et l’iPhone ne sont pas d’accord sur ce qui se passe, terminer la séance sur l’un
		ou l’autre les remet d’accord.
	</li>
</ul>

<p>
	La fréquence cardiaque et les calories mesurées par la montre sont intégrées à la séance quand
	elle se termine : elles peuvent donc apparaître un instant après que tu as touché Terminer, plutôt
	qu’immédiatement.
</p>

<h2 id="live-activity">L’écran verrouillé ou la Dynamic Island n’affiche pas ma séance</h2>

<p>
	Les Activités en direct ont besoin de l’autorisation de notifications. Va dans
	<strong>Réglages</strong> → <strong>Notifications</strong> → <strong>eassy</strong>, et vérifie
	que les <strong>Activités en direct</strong> sont autorisées.
</p>

<p>
	Un mode de concentration, le mode Économie d’énergie, ou une séance lancée depuis ton poignet
	pendant que l’iPhone est verrouillé peuvent retarder leur apparition. Tout devrait rentrer dans
	l’ordre la prochaine fois que tu déverrouilles ton téléphone.
</p>

<h2 id="readiness">La forme d’entraînement affiche « Construction de ta base »</h2>

<p>
	C’est normal après une nouvelle installation, et c’est voulu. La forme d’entraînement compare
	aujourd’hui à <em>ta</em> norme (ton propre sommeil, ta variabilité de la fréquence cardiaque et
	ta fréquence cardiaque au repos sur les semaines précédentes) plutôt qu’à une moyenne de
	population.
</p>

<p>
	Tant que l’historique ne suffit pas pour que cette comparaison ait un sens, eassy affiche la phase
	d’apprentissage au lieu d’inventer un score. Continue d’enregistrer tes séances et de porter ta
	montre la nuit, et le score finira par apparaître.
</p>

<h2 id="training-balance">L’équilibre d’entraînement affiche « Aucune donnée »</h2>

<p>
	L’équilibre d’entraînement compare ta charge d’entraînement récente à la charge à plus long terme
	à laquelle ton corps s’est adapté. Il lui faut un historique de séances pour la calculer, et il
	affiche <strong>Aucune donnée</strong> plutôt qu’un 0,00 fabriqué de toutes pièces quand cet
	historique ne suffit pas.
</p>

<p>
	Tant que la base à long terme se construit, la valeur s’affiche mais est signalée comme encore en
	cours d’établissement. Les jours de repos ne la faussent pas : ils font simplement baisser le
	ratio, et c’est bien le but.
</p>

<h2 id="smart-progression">La progression intelligente n’ajuste pas mes charges</h2>

<p>Plusieurs raisons peuvent expliquer qu’elle maintienne tes objectifs :</p>

<ul>
	<li>
		<strong>Phase d’apprentissage.</strong> La progression intelligente attend que tu aies
		enregistré <strong>cinq séances dans eassy</strong> avant de modifier un objectif. Les séances
		importées d’Apple Santé ne comptent pas : seules comptent celles que tu as réellement
		enregistrées dans l’app.
	</li>
	<li>
		<strong>Elle est réglée sur Aucune.</strong> Vérifie dans <strong>Toi</strong> →
		<strong>Profil d’entraînement</strong> → <strong>Progression intelligente</strong>.
	</li>
	<li>
		<strong>Forme faible.</strong> Les jours de forme faible, le moteur maintient volontairement
		tes objectifs plutôt que de te pousser.
	</li>
	<li>
		<strong>Une longue interruption.</strong> Après plusieurs semaines d’absence, elle maintient ton
		objectif précédent au lieu d’interpréter la pause comme « plus fort maintenant ».
	</li>
	<li>
		<strong>Certains mouvements ne progressent jamais automatiquement.</strong> Les exercices de
		mobilité et de pliométrie suivent ton rythme, par choix.
	</li>
</ul>

<p>
	Quand elle ajuste quelque chose, la valeur modifiée porte un petit repère vert. Touche-le pour
	savoir exactement pourquoi l’objectif a changé.
</p>

<h2 id="interrupted-workout">Ma séance a été interrompue</h2>

<p>
	Si eassy se ferme, plante ou si ton téléphone redémarre en pleine séance, rouvrir l’app reprend la
	séance là où tu t’étais arrêté, avec les séries déjà enregistrées. Pas besoin de tout
	recommencer.
</p>

<p>
	Les sauvegardes de reprise sont volontairement de courte durée : reprends la séance le jour même
	plutôt que plusieurs jours après.
</p>

<h2 id="your-data">Où sont stockées tes données</h2>

<p>
	eassy ne demande pas de compte, et ton historique de séances, tes modèles et ton profil restent
	<strong>sur ton iPhone</strong> : ni dans un compte cloud eassy, ni dans iCloud ou CloudKit.
</p>

<p>Ce qu’il vaut mieux savoir avant d’en avoir besoin :</p>

<ul>
	<li>
		supprimer l’app ou perdre l’appareil peut faire perdre ces données, et comme nous n’en recevons
		jamais de copie, nous ne pouvons pas les restaurer pour toi ;
	</li>
	<li>
		une sauvegarde chiffrée de l’iPhone (sauvegarde iCloud ou sur ordinateur) permet de les
		conserver d’un appareil à l’autre.
	</li>
</ul>

<p>
	Les séances que tu as enregistrées dans Apple Santé y restent quoi qu’il arrive, et se gèrent
	depuis Apple Santé.
</p>

<h2 id="settings">Unités, début de semaine et langue</h2>

<p>
	Les unités de poids et de distance, et le jour où commence ta semaine, se règlent dans l’écran
	<strong>Toi</strong>. L’unité de poids peut aussi être modifiée pour un exercice en particulier.
</p>

<p>
	eassy est disponible en anglais, ukrainien, allemand, français, espagnol et portugais (Portugal),
	et suit la langue de ton iPhone. Tu peux la changer dans
	<strong>Toi</strong> → <strong>Langue</strong>.
</p>

<h2 id="analytics">Désactiver les statistiques d’utilisation</h2>

<p>
	eassy enregistre des informations d’utilisation anonymes (les fonctions utilisées, et des
	chiffres de synthèse comme la durée d’une séance) pour nous aider à améliorer l’app. Elles n’incluent jamais tes données Apple Santé,
	tes mesures corporelles ni le nom de tes séances.
</p>

<p>
	Tu peux les désactiver à tout moment dans <strong>Toi</strong> → <strong>Confidentialité</strong>
	→ <strong>Statistiques d’utilisation</strong>. Rien dans l’app n’en dépend. La
	<a href={href('/privacy-policy')}>politique de confidentialité</a> détaille exactement ce qui est
	collecté et ce qui ne l’est pas.
</p>

<h2 id="requirements">Configuration requise</h2>

<ul>
	<li>iPhone sous iOS 26.4 ou version ultérieure.</li>
	<li>Apple Watch sous watchOS 26.4 ou version ultérieure, pour l’app compagnon sur la montre.</li>
	<li>Apple Santé, pour les fonctions de forme, de fréquence cardiaque et de charge d’entraînement. Facultatif.</li>
	<li>
		Certains textes de coaching générés par l’IA sur l’appareil nécessitent un appareil compatible
		avec Apple Intelligence. Sinon, eassy affiche des textes rédigés à l’avance plutôt que rien.
	</li>
</ul>

<h2 id="bugs-and-requests">Signaler un bug ou proposer une fonctionnalité</h2>

<p>
	Dans les deux cas, écris à <a href="mailto:info@eassy.app">info@eassy.app</a>. Les demandes de
	fonctionnalités sont vraiment lues : une bonne description du problème d’entraînement que tu
	cherches à résoudre nous est bien plus utile qu’une solution toute faite.
</p>

<p>
	Si eassy t’est utile, un avis sur
	<a href={APP_STORE_URL} rel="noopener noreferrer">l’App Store</a> aide plus que tu ne le crois.
</p>

<p>
	Voir aussi la <a href={href('/privacy-policy')}>politique de confidentialité</a> et les
	<a href={href('/terms-and-conditions')}>conditions générales d’utilisation</a>.
</p>
