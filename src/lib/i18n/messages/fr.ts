import type { Messages } from './en';
import home from './parts/fr-home';

/** The site's copy in French (France), translated from en.ts (docs/translation.md). */
const fr: Messages = {
	home,
	common: {
		download: 'Télécharger',
		home: 'Accueil',
		footer: {
			label: 'Pied de page',
			tools: 'Calculateurs',
			privacy: 'Confidentialité',
			terms: 'Conditions',
			support: 'Assistance',
			cookies: 'Cookies'
		},
		switcher: {
			label: 'Langue',
			current: 'Français'
		},
		cookie: {
			text: 'Nous utilisons des cookies de mesure d’audience pour comprendre comment le site est utilisé. Rien n’est collecté tant que tu n’as pas accepté. Pour en savoir plus, consulte notre <a href="{privacy}">politique de confidentialité</a>.',
			decline: 'Refuser',
			accept: 'Accepter'
		},
		badge: { kicker: 'Télécharger dans', wordmark: 'l’App Store' },
		breadcrumb: 'Fil d’Ariane',
		close: {
			title: 'Chaque série, enregistrée au poignet.',
			lead: 'eassy est une app de musculation gratuite pour iPhone et Apple Watch.',
			meta: 'Pas de compte. Tes données restent sur ton iPhone.'
		},
		units: 'Unités',
		questions: 'Des questions ? Des réponses.'
	},

	tools: {
		crumb: 'Calculateurs',
		title: 'Calculateurs de musculation gratuits — eassy',
		description:
			'Calculateurs gratuits pour la musculation : estime ton 1RM, planifie tes charges d’entraînement et calcule les disques à mettre sur la barre. Sans inscription.',
		heading: 'Des calculateurs pour la muscu.',
		intro: 'Des calculateurs gratuits pour planifier tes entraînements. Sans inscription, rien à installer.',
		byLift: '{tool} par mouvement',
		oneRepMax: {
			name: 'Calculateur de 1RM',
			summary: 'Estime ton 1RM à partir de n’importe quelle série de 1 à 12 répétitions.'
		},
		plates: {
			name: 'Calculateur de disques',
			summary: 'Trouve les disques à charger de chaque côté de la barre, en kg ou en lb.'
		}
	},

	oneRepMax: {
		title: 'Calcul 1RM : calculateur de RM gratuit, kg et lb — eassy',
		description:
			'Calcul du 1RM en musculation à partir de n’importe quelle série de 1 à 12 répétitions. Formule d’Epley, comparée à celles de Brzycki et de Lombardi. En kg et en lb.',
		ldDescription:
			'Estime ta charge maximale sur une répétition (1RM) à partir du poids et des répétitions d’une série, avec les formules d’Epley, de Brzycki et de Lombardi.',
		name: 'Calculateur de 1RM',
		claim: ['Connais ton max.', 'Sans le tester.'],
		lead: 'Entre une série difficile. Le calculateur en déduit <strong>la charge maximale que tu pourrais soulever sur une répétition</strong>, sans pareur ni séance de test.',
		percent: {
			title: ['Tous les pourcentages.', 'Un seul tableau.'],
			intro:
				'La plupart des programmes donnent les charges en pourcentage du 1RM. Les voici toutes, calculées sur le tien et arrondies à ce que tu peux charger sur la barre.'
		},
		formulas: {
			title: 'Une série. Trois formules.',
			intro:
				'Chaque formule estime le max à sa manière. Sur une seule répétition, toutes donnent le poids soulevé ; l’écart se creuse ensuite à chaque répétition supplémentaire.',
			used: 'Utilisée ci-dessus',
			compare: 'Pour comparaison',
			epley: {
				expression: 'poids × (1 + rép. ÷ 30)',
				note: 'La plus répandue, et celle qu’utilise l’app eassy.'
			},
			brzycki: {
				expression: 'poids × 36 ÷ (37 − rép.)',
				note: 'Donne un résultat plus bas qu’Epley en dessous de 10 répétitions, et la rejoint à 10.'
			},
			lombardi: {
				expression: 'poids × rép.^0,10',
				note: 'Une courbe de puissance qui monte vite sur les premières répétitions, puis s’aplatit.'
			}
		},
		questions: [
			{
				q: 'Quelle est la précision d’un 1RM estimé ?',
				a: 'À partir d’une série difficile de 2 à 6 répétitions, l’estimation est en général juste à quelques pour cent près. Elle devient moins fiable à mesure que les répétitions augmentent, et elle suppose une série proche de l’échec : une série où tu avais encore beaucoup de marge donnera un chiffre trop bas.'
			},
			{
				q: 'Pourquoi {max} répétitions au maximum ?',
				a: 'Les formules sont calées sur des séries lourdes à peu de répétitions. Au-delà de 10 à 12 répétitions environ, l’endurance musculaire compte plus que la force et les formules divergent vite : ce calculateur s’arrête donc à {max}.'
			},
			{
				q: 'Quelle formule choisir ?',
				a: 'Choisis-en une et tiens-t’y : une estimation constante suit mieux tes progrès que de passer de l’une à l’autre. Epley est la plus courante, et c’est celle qu’utilise l’app eassy.'
			},
			{
				q: 'Comment choisir mes charges de travail à partir de mon 1RM ?',
				a: 'La plupart des programmes donnent les charges en pourcentage du 1RM : environ 85 % pour des séries de 5, environ 75 % pour des séries de 8 et environ 65 % pour des séries de 12. Le tableau ci-dessus calcule chaque charge à partir de ton max.'
			},
			{
				q: 'Faut-il plutôt tester un vrai 1RM ?',
				a: 'Tu peux, avec un pareur et un bon échauffement, mais la récupération est longue et le risque de blessure plus élevé. Pour la plupart des pratiquants, réestimer son max de temps en temps à partir d’une série difficile suffit.'
			}
		],
		app: {
			title: ['Ton max, toujours à jour.', 'À chaque série enregistrée.'],
			text: '<strong>eassy calcule un max estimé pour chaque exercice</strong> à partir de ta meilleure série enregistrée, avec la même formule d’Epley, sur iPhone et Apple Watch. La progression intelligente propose ensuite la prochaine charge à tenter.'
		},
		calc: {
			yourSet: 'Ta série',
			weight: 'Poids',
			less: 'Moins de poids',
			more: 'Plus de poids',
			reps: 'Répétitions',
			estimated: '1RM estimé',
			from: 'À partir de {weight} × {reps}, avec la formule d’Epley.',
			enter: 'Entre le poids que tu as soulevé.'
		},
		repsWord: { one: 'répétition', other: 'répétitions' },
		table: {
			caption: 'Charges d’entraînement en pourcentage de ton 1RM',
			percent: '% du 1RM',
			weight: 'Poids',
			reps: 'Répétitions (environ)'
		},
		toPlates:
			'Pour monter l’une de ces charges sur la barre, le <a href="{href}">calculateur de disques</a> indique les disques à mettre de chaque côté.',
		byLift: 'Par mouvement',
		allLifts: 'Tous les mouvements',
		variant: {
			more: 'Le détail du calcul et la comparaison entre les formules se trouvent sur le <a href="{href}">calculateur de 1RM</a>.'
		}
	},

	lifts: {
		bench: {
			name: 'Développé couché',
			short: 'Développé couché',
			title: 'Calcul max développé couché (1RM), kg et lb — eassy',
			description:
				'Calcule ton max au développé couché (1RM) à partir de n’importe quelle série de 1 à 12 répétitions, puis vois tes charges de 50 % à 100 %. En kg et en lb.',
			calculator: 'Calcul du max au développé couché',
			claim: ['Ton max au développé couché.', 'Sans pareur.'],
			lead: 'Entre une série difficile au développé couché : tu obtiens ton 1RM estimé et la charge correspondant à chaque pourcentage de travail.',
			percent: {
				title: ['Tes charges au développé couché.', 'Pourcentage par pourcentage.'],
				intro:
					'La plupart des programmes donnent les charges en pourcentage du 1RM. Les voici toutes, calculées sur ton max au développé couché et arrondies à ce que tu peux charger sur la barre.'
			},
			testing: {
				title: 'Tester un vrai max au développé couché.',
				intro: 'Si tu veux vraiment aller au max, organise-toi pour qu’une répétition ratée ne te coûte rien.',
				steps: [
					'Fais-le avec un pareur, ou avec les barres de sécurité réglées juste sous ta poitrine en position basse.',
					'Échauffe-toi en quatre ou cinq séries, en baissant les répétitions à mesure que la charge monte : environ 50 %, 70 %, 80 % et 90 % du max que tu vises.',
					'Touche la poitrine à chaque répétition et pousse sans rebond. Un rebond sur la poitrine fausse le chiffre vers le haut.',
					'Repose-toi 3 à 5 minutes entre les tentatives lourdes, et arrête la séance dès qu’une répétition ralentit au point de coincer.'
				]
			},
			questions: [
				{
					q: 'Mon 1RM au développé couché est-il bon ?',
					a: 'Cela dépend de ton poids de corps, de ton sexe et de ton ancienneté d’entraînement : il n’y a donc pas de réponse unique. Compare plutôt ton max à celui d’il y a quelques mois. Une progression régulière montre que ton entraînement fonctionne.'
				},
				{
					q: 'Quel pourcentage de mon 1RM pour un 5×5 au développé couché ?',
					a: 'Environ 75 à 80 % pour la plupart des pratiquants ; le tableau ci-dessus donne la charge. Si la dernière série coince, retire 5 % à la séance suivante.'
				},
				{
					q: 'Les répétitions avec pause changent-elles l’estimation ?',
					a: 'Un peu : avec un temps d’arrêt sur la poitrine, on soulève moins qu’en enchaînant les répétitions sans pause. Estime à partir de répétitions faites comme tu t’entraînes d’habitude, et fais-les toujours de la même façon.'
				},
				{
					q: 'À quelle fréquence réestimer mon max au développé couché ?',
					a: 'Toutes les quatre à six semaines, ou à la fin d’un cycle. Pars d’une série difficile de 3 à 5 répétitions avec une technique propre, pas d’une série où elle s’est dégradée.'
				}
			]
		},
		squat: {
			name: 'Squat',
			short: 'Squat',
			title: 'Calcul 1RM squat gratuit, kg et lb — eassy',
			description:
				'Estime ton 1RM au squat à partir de n’importe quelle série de 1 à 12 répétitions, puis vois tes charges de 50 % à 100 %. En kg et en lb.',
			calculator: 'Calculateur de 1RM au squat',
			claim: ['Ton max au squat.', 'Sans t’épuiser.'],
			lead: 'Entre une série difficile au squat : tu obtiens ton 1RM estimé et la charge correspondant à chaque pourcentage de travail.',
			percent: {
				title: ['Tes charges au squat.', 'Pourcentage par pourcentage.'],
				intro:
					'La plupart des programmes donnent les charges en pourcentage du 1RM. Les voici toutes, calculées sur ton max au squat et arrondies à ce que tu peux charger sur la barre.'
			},
			testing: {
				title: 'Tester un vrai max au squat.',
				intro: 'Si tu veux vraiment aller au max, organise-toi pour qu’une répétition ratée ne te coûte rien.',
				steps: [
					'Fais tes squats dans une cage, avec les barres de sécurité réglées juste sous ta position basse.',
					'Échauffe-toi en quatre ou cinq séries, en baissant les répétitions à mesure que la charge monte : environ 50 %, 70 %, 80 % et 90 % du max que tu vises.',
					'Descends à la même profondeur à chaque répétition, échauffement compris. Une répétition pas assez profonde ne compte pas comme un max.',
					'Repose-toi 3 à 5 minutes entre les tentatives lourdes, et arrête la séance dès qu’une répétition ralentit au point de coincer.'
				]
			},
			questions: [
				{
					q: 'Mon 1RM au squat est-il bon ?',
					a: 'Cela dépend de ton poids de corps, de ton sexe et de ton ancienneté d’entraînement : il n’y a donc pas de réponse unique. Compare plutôt ton max à celui d’il y a quelques mois. Une progression régulière montre que ton entraînement fonctionne.'
				},
				{
					q: 'La profondeur du squat change-t-elle mon estimation ?',
					a: 'Oui. On soulève plus en demi-squat qu’en squat complet : estime à partir de séries à la profondeur où tu t’entraînes d’habitude, sinon le chiffre ne collera pas à tes charges de travail.'
				},
				{
					q: 'Barre haute ou barre basse ?',
					a: 'La plupart des pratiquants soulèvent un peu plus en barre basse. Si tu pratiques les deux, garde une estimation pour chacune.'
				},
				{
					q: 'À quelle fréquence réestimer mon max au squat ?',
					a: 'Toutes les quatre à six semaines, ou à la fin d’un cycle. Pars d’une série difficile de 3 à 5 répétitions en amplitude complète.'
				}
			]
		},
		deadlift: {
			name: 'Soulevé de terre',
			short: 'Soulevé de terre',
			title: 'Calcul 1RM soulevé de terre gratuit, kg et lb — eassy',
			description:
				'Estime ton 1RM au soulevé de terre à partir de n’importe quelle série de 1 à 12 répétitions, puis vois tes charges de 50 % à 100 %. En kg et en lb.',
			calculator: 'Calculateur de 1RM au soulevé de terre',
			claim: ['Ton max au soulevé de terre.', 'Sans tentative à 100 %.'],
			lead: 'Entre une série difficile au soulevé de terre : tu obtiens ton 1RM estimé et la charge correspondant à chaque pourcentage de travail.',
			percent: {
				title: ['Tes charges au soulevé de terre.', 'Pourcentage par pourcentage.'],
				intro:
					'La plupart des programmes donnent les charges en pourcentage du 1RM. Les voici toutes, calculées sur ton max au soulevé de terre et arrondies à ce que tu peux charger sur la barre.'
			},
			testing: {
				title: 'Tester un vrai max au soulevé de terre.',
				intro: 'Si tu veux vraiment aller au max, veille à ce que chaque répétition reste propre et reproductible.',
				steps: [
					'Tire depuis le sol avec des disques de diamètre standard, pour que la barre parte à la hauteur habituelle.',
					'Échauffe-toi en quatre ou cinq séries, en baissant les répétitions à mesure que la charge monte : environ 50 %, 70 %, 80 % et 90 % du max que tu vises.',
					'Repose la barre et replace-toi à chaque répétition. Si tu enchaînes sans marquer l’arrêt, la barre rebondit sur le sol et le chiffre sort trop haut.',
					'Arrête la tentative dès que ton dos s’arrondit. Un max obtenu avec une technique dégradée n’est pas une base fiable pour t’entraîner.'
				]
			},
			questions: [
				{
					q: 'Mon 1RM au soulevé de terre est-il bon ?',
					a: 'Cela dépend de ton poids de corps, de ton sexe et de ton ancienneté d’entraînement : il n’y a donc pas de réponse unique. Compare plutôt ton max à celui d’il y a quelques mois. Une progression régulière montre que ton entraînement fonctionne.'
				},
				{
					q: 'Sur combien de répétitions faire l’estimation ?',
					a: 'Entre trois et cinq. Au soulevé de terre, la prise et le bas du dos fatiguent vite : une série de 10 donne en général un chiffre inférieur à ta force réelle.'
				},
				{
					q: 'Les sangles changent-elles mon max ?',
					a: 'Souvent, oui : avec des sangles, la prise ne limite plus, et le max sort plus haut. Estime à partir de séries faites dans les mêmes conditions que ton test.'
				},
				{
					q: 'Sumo ou classique ?',
					a: 'La plupart des pratiquants sont plus forts dans l’un que dans l’autre. Si tu pratiques les deux, garde une estimation pour chacun.'
				}
			]
		}
	},

	plates: {
		title: 'Calculateur de disques : charge par côté, kg et lb — eassy',
		description:
			'Entre une charge cible : le calculateur indique les disques à mettre de chaque côté. Choisis tes disques et le poids de la barre, barre olympique ou autre. En kg et en lb.',
		ldDescription:
			'Calcule quels disques mettre de chaque côté d’une barre pour n’importe quelle charge cible, en kg ou en lb, selon ta barre et tes disques.',
		eyebrow: 'Calculateur de disques',
		claim: ['Le poids voulu.', 'Chargé comme il faut.'],
		lead: 'Entre le poids que tu veux sur la barre. Le calculateur affiche <strong>les disques à charger de chaque côté</strong>, selon ta barre et les disques de ta salle.',
		toOneRepMax:
			'Tu connais ton max ? Le <a href="{href}">calculateur de 1RM</a> donne ta charge à chaque pourcentage.',
		loading: {
			title: ['Bien charger.', 'À chaque fois.'],
			intro:
				'Quelques habitudes pour garder la barre droite, les disques en place et le bon poids sur la barre.',
			steps: [
				{
					title: 'Le plus lourd d’abord.',
					text: 'Glisse les gros disques contre la butée, puis les plus petits à la suite. Le calculateur les liste dans cet ordre.'
				},
				{
					title: 'Pareil des deux côtés.',
					text: 'Charge un côté, puis fais pareil de l’autre avant de soulever. Une barre déséquilibrée penche et tourne, même à un petit disque près.'
				},
				{
					title: 'Des colliers à chaque série.',
					text: 'Bloque les disques pour qu’ils ne glissent pas le long du manchon. Les colliers à ressort ne pèsent presque rien ; les colliers de compétition pèsent 2,5 kg chacun.'
				}
			]
		},
		questions: [
			{
				q: 'La charge cible inclut-elle la barre ?',
				a: 'Oui. Entre le total que tu veux soulever, barre comprise : le calculateur retire la barre avant de répartir les disques de chaque côté.'
			},
			{
				q: 'Combien pèse une barre olympique ?',
				a: 'Une barre olympique standard pèse 20 kg ; aux États-Unis, elle est vendue comme pesant 45 lb (en réalité 44 lb). Une barre olympique femme pèse 15 kg, soit 35 lb. Si la tienne indique une autre valeur, choisis Personnalisée et saisis-la.'
			},
			{
				q: 'Combien pèse une barre EZ ?',
				a: 'Cela dépend du fabricant : de 7 à 13 kg environ, soit 15 à 30 lb. Le calculateur part sur 10 kg ou 25 lb ; vérifie l’inscription sur la tienne et utilise Personnalisée si elle diffère.'
			},
			{
				q: 'Pourquoi le calculateur ne tombe-t-il pas pile sur mon poids ?',
				a: 'Les disques se chargent par paires : le plus petit écart possible vaut donc deux fois ton plus petit disque, soit 5 lb avec des disques de 2,5 lb, ou 2,5 kg avec des disques de 1,25 kg. Quand la cible tombe entre deux, le calculateur charge le poids le plus proche en dessous et t’indique le suivant.'
			},
			{
				q: 'Puis-je mélanger des disques en kg et en lb ?',
				a: 'Oui, mais les totaux ne tombent plus juste : un disque de 20 kg fait 44,1 lb, et un disque de 45 lb fait 20,4 kg. Le calculateur travaille dans une seule unité à la fois : choisis celle indiquée sur tes disques.'
			},
			{
				q: 'Les colliers comptent-ils dans le poids ?',
				a: 'Les colliers à ressort sont assez légers pour être ignorés. Les colliers de compétition pèsent 2,5 kg chacun : si tu les utilises, ajoute 5 kg au poids de la barre avec Personnalisée.'
			}
		],
		app: {
			title: ['La charge suivante.', 'Proposée à chaque série.'],
			text: '<strong>La progression intelligente propose la prochaine charge à tenter</strong> pour chaque exercice, d’après les séries que tu enregistres sur iPhone et Apple Watch. Tu charges, tu soulèves, tu enregistres.'
		},
		calc: {
			label: 'Calculateur de disques',
			yourBar: 'Ta barre',
			target: 'Charge cible',
			less: 'Moins de poids',
			more: 'Plus de poids',
			bar: 'Barre',
			bars: { barbell: 'Barre olympique', womens: 'Femme', ez: 'Barre EZ', custom: 'Personnalisée' },
			barWeight: 'Poids de la barre',
			plates: 'Tes disques',
			plateLabel: 'Disques de {weight} {unit}',
			eachSide: 'De chaque côté',
			noPlates: 'Aucun disque',
			tooHeavy: 'C’est au-delà de tous les records. Entre au maximum {max} {unit}.',
			empty: 'Entre le poids que tu veux sur la barre.',
			barOnly: '{target}, ce n’est pas plus que la barre elle-même : {bar} à vide.',
			exact: '<strong>{total}</strong> : la barre de {bar} et {side} de chaque côté.',
			short: '<strong>Il manque {short} pour {target}.</strong> {total} est le poids le plus proche que tu puisses charger avec ces disques.',
			next: 'Juste au-dessus : {next}.'
		}
	},

	appClose: {
		eyebrow: 'eassy',
		alt: 'eassy sur Apple Watch et iPhone : la progression intelligente propose d’ajouter 5 lb au rowing barre buste penché, car l’objectif a été atteint la dernière fois.'
	}
};

export default fr;
