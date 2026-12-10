/**
 * The Feature landings' copy in French, translated from en-features.ts
 * (docs/translation.md). Part of `fr`, as `features`.
 */
export default {
	/** The tiles linking the Feature landings to each other. */
	more: 'Aussi dans eassy.',
	open: 'En savoir plus',
	watchSummary: 'Séries, repos et fréquence cardiaque, enregistrés au poignet.',

	readiness: {
		meta: {
			title: 'Forme d’entraînement : un score de récupération quotidien d’après la VFC et le sommeil — eassy',
			description:
				'La forme d’entraînement réunit ton sommeil, ta VFC, ta fréquence cardiaque au repos et ta charge d’entraînement récente en un score quotidien, comparé à ta propre référence sur 28 jours. Application gratuite sur iPhone et Apple Watch.',
			ldDescription:
				'Une application de musculation pour iPhone et Apple Watch avec la forme d’entraînement, un score de récupération quotidien calculé d’après le sommeil, la VFC, la fréquence cardiaque au repos et la charge d’entraînement.'
		},
		name: 'Forme d’entraînement',
		link: 'En savoir plus sur la forme d’entraînement',
		summary: 'Un score quotidien tiré du sommeil, de la VFC, de la fréquence cardiaque au repos et de la charge d’entraînement.',
		eyebrow: 'Forme d’entraînement',
		title: 'Sache où en est ta récupération avant la première série.',
		lead: 'Chaque matin, eassy lit ton sommeil, ta VFC et ta fréquence cardiaque au repos dans Apple Santé, tient compte de ce que tes dernières séances t’ont demandé, et <strong>en tire un score unique, de 0 à 100 %</strong>.',
		points: [
			{
				title: 'Quatre signaux, un seul score.',
				body: 'Sommeil, variabilité de la fréquence cardiaque, fréquence cardiaque au repos et charge d’entraînement reçoivent chacun leur propre note, puis sont combinés dans le chiffre que tu vois.'
			},
			{
				title: 'Ta référence, c’est toi.',
				body: 'Chaque signal est comparé à tes 28 derniers jours, pas à une moyenne de population. Une journée normale pour toi apparaît comme normale.'
			},
			{
				title: 'Un vrai problème suffit.',
				body: 'Une nuit trop courte ou une semaine bien plus chargée fait baisser le score, même si tout le reste semble bon. La moyenne ne l’efface pas.'
			},
			{
				title: 'Le programme s’adapte.',
				body: 'Un jour de forme modérée, la progression intelligente ne propose que la plus petite hausse. Un jour de forme faible ou médiocre, elle maintient tes objectifs.'
			},
			{
				title: 'Pas de chiffres inventés.',
				body: 'Tant que l’historique ne suffit pas pour comparer, eassy indique qu’il établit ta référence au lieu d’afficher un score.'
			}
		],
		table: {
			title: 'Cinq niveaux.',
			intro: 'Le niveau donne le ton de la journée. C’est un repère, pas une règle : tu peux lancer n’importe quelle séance.',
			columns: ['Niveau', 'Score', 'Ce que ça veut dire'],
			rows: [
				['Optimale', 'au-dessus de 95 %', 'Ta récupération est exceptionnelle. Un bon jour pour une séance exigeante ou un nouveau record.'],
				['Bonne', '75 % à 94 %', 'Bien récupéré, tu es prêt pour ta séance prévue, y compris un travail d’intensité modérée à élevée.'],
				['Modérée', '50 % à 74 %', 'Tu peux t’entraîner, mais reste dans ta charge habituelle et privilégie un travail contrôlé et de qualité.'],
				['Faible', '25 % à 49 %', 'La récupération est en retard. Reste léger aujourd’hui : mobilité, aérobie facile, technique ou récupération active.'],
				['Médiocre', 'en dessous de 25 %', 'La fatigue est élevée. Le repos ou un mouvement très léger est le meilleur choix aujourd’hui.']
			]
		},
		note: 'La forme d’entraînement est un repère, pas un diagnostic. Elle nécessite l’accès à Apple Santé et fonctionne au mieux avec l’Apple Watch. Tes données de sommeil, de VFC et de fréquence cardiaque ne quittent jamais ton iPhone.',
		faq: [
			{
				q: 'Qu’est-ce qu’un bon score de forme d’entraînement ?',
				a: 'Bonne et Optimale, dès 75 %, veulent dire que tu as bien récupéré. Modérée, c’est un jour d’entraînement ordinaire. Faible et Médiocre, sous 50 %, sont des jours pour y aller doucement.'
			},
			{
				q: 'Faut-il une Apple Watch ?',
				a: 'C’est avec elle que ça marche le mieux. La VFC et la fréquence cardiaque au repos viennent d’Apple Santé, et c’est l’Apple Watch qui les mesure pendant la nuit. Sans elles, eassy enregistre et planifie quand même tes entraînements.'
			},
			{
				q: 'Quand aurai-je mon premier score ?',
				a: 'Dès qu’eassy a assez de ton historique pour comparer. D’ici là, il indique qu’il établit ta référence. Plus Apple Santé contient déjà de nuits et de séances, plus ce sera rapide.'
			},
			{
				q: 'Mes données de santé sont-elles partagées ?',
				a: 'Non. Sommeil, VFC et fréquence cardiaque sont lus sur ton iPhone et n’en sortent jamais. Pas de compte, pas de copie sur un serveur.'
			},
			{
				q: 'Quelle différence avec l’équilibre d’entraînement ?',
				a: 'La forme d’entraînement porte sur aujourd’hui : à quel point tu as récupéré. L’équilibre d’entraînement porte sur la tendance : ta dernière semaine d’entraînement comparée aux six précédentes.'
			}
		]
	},

	progression: {
		meta: {
			title: 'Application de surcharge progressive : la progression intelligente — eassy',
			description:
				'La progression intelligente te propose de petites hausses de charge ou de répétitions quand tu les as méritées, d’après ce que tu as réellement soulevé. Cinq niveaux, et elle maintient tes objectifs après une pause ou un jour de forme faible. Application gratuite sur iPhone et Apple Watch.',
			ldDescription:
				'Une application de musculation pour iPhone et Apple Watch avec la progression intelligente, qui applique la surcharge progressive en fixant les prochaines charges et répétitions d’après les séances enregistrées.'
		},
		name: 'Progression intelligente',
		link: 'En savoir plus sur la progression intelligente',
		summary: 'Ta prochaine charge ou répétition, fixée d’après ce que tu as vraiment soulevé.',
		eyebrow: 'Progression intelligente',
		title: 'La surcharge progressive, calculée pour toi.',
		lead: 'Progresser, c’est en faire un peu plus au fil du temps. <strong>La progression intelligente fixe tes prochaines charges et répétitions d’après ce que tu as réellement soulevé</strong>, pour que chaque séance commence avec un objectif que tu as mérité.',
		points: [
			{
				title: 'D’abord, elle observe.',
				body: 'Pendant tes cinq premières séances enregistrées dans eassy, elle se contente de regarder. Les séances importées d’Apple Santé ne comptent pas dans ces cinq.'
			},
			{
				title: 'Prête dès le départ.',
				body: 'Lance une séance depuis un modèle, et la première série affiche déjà le nouvel objectif. Une petite pastille ▲ indique ce qui a changé, et un toucher explique pourquoi.'
			},
			{
				title: 'Chaque exercice à son rythme.',
				body: 'Les gros exercices polyarticulaires progressent plus lentement et exigent d’avoir atteint l’objectif. Les exercices d’isolation avancent plus en douceur, les polyarticulaires aux haltères ajoutent des répétitions avant la charge, et la mobilité ne progresse pas du tout.'
			},
			{
				title: 'Elle sait quand marquer le pas.',
				body: 'Après une pause de plusieurs semaines, elle garde ton dernier objectif au lieu de supposer que tu as gagné en force. Un jour de forme modérée, elle fait le plus petit pas ; un jour de forme faible ou médiocre, elle maintient.'
			},
			{
				title: 'Tu as toujours le dernier mot.',
				body: 'Tu peux modifier chaque suggestion directement sur la série, avant de soulever.'
			}
		],
		table: {
			title: 'Cinq niveaux.',
			intro: 'Choisis jusqu’où pousser dans Profil d’entraînement. Standard est le niveau par défaut.',
			columns: ['Niveau', 'Toutes les 2 semaines', 'Idéal pour'],
			rows: [
				['Aucune', '0 %', 'Pas de progression automatique. Charges et répétitions restent telles que tu les as définies, pour le travail technique ou une phase de maintien.'],
				['Faible', '+2 %', 'Une progression douce et graduelle. Un choix sûr pour les débutants ou pour reprendre après une pause.'],
				['Standard', '+5 %', 'Une progression équilibrée pour la plupart des objectifs, de la force à la masse musculaire en passant par la condition générale, sans en faire trop.'],
				['Élevé', '+8 %', 'Une progression plus rapide et plus exigeante, pour les pratiquants expérimentés qui veulent des gains sans attendre.'],
				['Extrême', '+10 %', 'Une progression agressive pour les pratiquants expérimentés aux objectifs avancés, capables d’encaisser une forte sollicitation.']
			]
		},
		note: '',
		faq: [
			{
				q: 'Qu’est-ce que la surcharge progressive ?',
				a: 'C’est demander un peu plus à tes muscles au fil du temps, en ajoutant de la charge, des répétitions ou des séries, pour qu’ils continuent de s’adapter. La progression intelligente tient les comptes : elle regarde ce que tu as soulevé la dernière fois et fixe l’étape suivante.'
			},
			{
				q: 'De combien augmente-t-elle ?',
				a: 'En Standard, d’environ 5 % toutes les deux semaines en moyenne. Les gros exercices polyarticulaires progressent plus lentement que les exercices d’isolation, et les exercices aux haltères ajoutent des répétitions avant la charge.'
			},
			{
				q: 'Pourquoi ma charge n’a-t-elle pas augmenté ?',
				a: 'La progression intelligente n’augmente que si tu as atteint ton objectif la dernière fois. Elle maintient aussi après une pause de plusieurs semaines, un jour de forme faible, et pendant tes cinq premières séances, le temps d’apprendre.'
			},
			{
				q: 'Peut-on la désactiver ?',
				a: 'Oui. Règle la progression intelligente sur Aucune dans Profil d’entraînement, et tes charges et répétitions restent exactement telles que tu les as définies.'
			},
			{
				q: 'C’est gratuit ?',
				a: 'Oui. Tous les niveaux sont gratuits, pour tout le monde.'
			}
		]
	},

	balance: {
		meta: {
			title: 'Équilibre d’entraînement : le ratio aigu:chronique de ta charge d’entraînement — eassy',
			description:
				'L’équilibre d’entraînement compare ta charge d’entraînement des 7 derniers jours à celle des 42 derniers, le ratio aigu:chronique, et indique si tu es en Optimal, en Désentraînement ou à risque plus élevé. Application gratuite sur iPhone et Apple Watch.',
			ldDescription:
				'Une application de musculation pour iPhone et Apple Watch avec l’équilibre d’entraînement, qui suit le ratio aigu:chronique de la charge d’entraînement.'
		},
		name: 'Équilibre d’entraînement',
		link: 'En savoir plus sur l’équilibre d’entraînement',
		summary: 'Ta dernière semaine d’entraînement face aux six précédentes.',
		eyebrow: 'Équilibre d’entraînement',
		title: 'Augmente la charge au rythme que ton corps encaisse.',
		lead: 'L’équilibre d’entraînement compare ta charge de la dernière semaine à celle à laquelle ton corps s’est adapté sur les six dernières. <strong>Le ratio montre si tu montes en charge, si tu te maintiens ou si tu en fais trop</strong>.',
		points: [
			{
				title: 'Aiguë contre chronique.',
				body: 'Ta charge aiguë est une moyenne sur 7 jours, ta charge chronique une moyenne sur 42 jours, les jours récents comptant davantage. L’équilibre d’entraînement, c’est la première divisée par la seconde.'
			},
			{
				title: 'L’effort, pour la musculation.',
				body: 'La charge d’une séance de musculation, c’est sa durée en minutes multipliée par l’effort que tu notes ensuite. Ta fréquence cardiaque monte à peine pendant que tu soulèves : elle ferait passer une séance dure pour une séance facile.'
			},
			{
				title: 'La fréquence cardiaque, pour le cardio.',
				body: 'Course, vélo et autres séances de cardio sont évalués selon les minutes passées dans chacune de tes zones de fréquence cardiaque, lues dans Apple Santé.'
			},
			{
				title: 'La tendance, pas la journée.',
				body: 'Une valeur élevée peut correspondre à un bloc intense voulu ; plusieurs d’affilée méritent ton attention. Le graphique couvre 7 jours, 4 semaines ou 6 mois.'
			},
			{
				title: 'Honnête dès le premier jour.',
				body: 'Tant que la référence sur 42 jours se construit, eassy affiche la valeur en la signalant comme en construction, et indique « Aucune donnée » plutôt qu’un 0,00 inventé.'
			}
		],
		table: {
			title: 'Quatre zones.',
			intro: 'Ratio TL = ATL / CTL : la charge d’entraînement aiguë divisée par la charge d’entraînement chronique. La valeur obtenue détermine la zone.',
			columns: ['Zone', 'Ratio', 'Ce que ça veut dire'],
			rows: [
				['Risque élevé', 'au-dessus de 1,50', 'Ta charge récente dépasse nettement ta base. Ce peut être un bloc intense voulu, mais la maintenir sans récupération augmente le risque de surmenage.'],
				['Risque moyen', '1,30 à 1,50', 'Tu t’entraînes au-dessus de ta plage habituelle. Une surcharge brève peut aider ; surveille ta récupération et n’y reste pas plusieurs jours de suite.'],
				['Optimal', '0,80 à 1,30', 'La zone idéale : un bon équilibre entre stress et récupération, qui favorise la progression.'],
				['Désentraînement', 'en dessous de 0,80', 'Ta charge récente est inférieure à ta base. Pas de souci pendant une récupération, mais une longue période ici te fait perdre peu à peu ta condition physique.']
			]
		},
		note: 'L’équilibre d’entraînement décrit ta charge de travail ; il ne prédit pas les blessures. Il nécessite l’accès à Apple Santé pour lire tes séances et ta fréquence cardiaque, qui ne quittent jamais ton iPhone.',
		faq: [
			{
				q: 'Qu’est-ce que le ratio de charge aigu:chronique ?',
				a: 'Ta charge d’entraînement récente divisée par ta charge sur le long terme. Dans eassy, la charge aiguë est une moyenne sur 7 jours et la charge chronique une moyenne sur 42 jours. Entre 0,80 et 1,30, tu t’entraînes à un rythme auquel ton corps est habitué.'
			},
			{
				q: 'Qu’est-ce qu’un bon équilibre d’entraînement ?',
				a: 'Entre 0,80 et 1,30, la zone Optimal. Au-dessus de 1,30, tu augmentes la charge plus vite que d’habitude ; en dessous de 0,80, tu en fais moins que ce à quoi ton corps s’est adapté.'
			},
			{
				q: 'Comment la charge est-elle calculée en musculation ?',
				a: 'C’est la durée de la séance en minutes, multipliée par l’effort de séance que tu notes ensuite. Une séance sans note d’effort compte quand même, avec une valeur intermédiaire à la place.'
			},
			{
				q: 'Combien de temps avant qu’il soit précis ?',
				a: 'La moyenne chronique couvre 42 jours, donc l’image se stabilise en six semaines environ. D’ici là, eassy signale la référence comme en construction.'
			},
			{
				q: 'Quelle différence avec la forme d’entraînement ?',
				a: 'L’équilibre d’entraînement porte sur ta charge de travail au fil des semaines. La forme d’entraînement porte sur aujourd’hui : à quel point tu as récupéré, d’après ton sommeil, ta VFC, ta fréquence cardiaque au repos et cette même charge.'
			}
		]
	}
};
