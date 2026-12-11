import type { Messages } from './en';
import home from './parts/fr-home';
import watch from './parts/fr-watch';
import features from './parts/fr-features';
import free from './parts/fr-free';
import compare from './parts/fr-compare';
import alternatives from './parts/fr-alternatives';
import roundups from './parts/fr-roundups';
import exercises from './parts/fr-exercises';
import glossary from './parts/fr-glossary';
import guides from './parts/fr-guides';
import programs from './parts/fr-programs';

/** The site's copy in French (France), translated from en.ts (docs/translation.md). */
const fr: Messages = {
	home,
	watch,
	features,
	free,
	compare,
	alternatives,
	roundups,
	exercises,
	glossary,
	guides,
	programs,
	common: {
		download: 'Télécharger',
		seeMore: 'Voir plus',
		menu: { open: 'Menu', close: 'Fermer le menu' },
		home: 'Accueil',
		footer: {
			label: 'Pied de page',
			training: 'Entraînement',
			watch: 'Apple Watch',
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
			'Calculateurs de musculation gratuits : estime ton 1RM, planifie tes charges et calcule les disques à mettre sur la barre. Sans inscription.',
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
		},
		warmUp: {
			name: 'Calculateur d’échauffement',
			summary:
				'Tes séries d’échauffement jusqu’à ta charge de travail, arrondies aux disques que tu peux charger.'
		},
		rpe: {
			name: 'Tableau RPE',
			summary:
				'Le pourcentage de ton 1RM pour 1 à 12 répétitions à RPE 6 à 10, ou directement les charges.'
		},
		dots: {
			name: 'Calculateur DOTS',
			summary: 'Compare ton total de powerlifting à celui d’athlètes de tous les poids de corps.'
		},
		wilks: {
			name: 'Calculateur Wilks',
			summary: 'Ton score Wilks et Wilks2 à partir du poids de corps et du total.'
		},
		ipfGl: {
			name: 'Calculateur IPF GL',
			summary: 'Les points IPF GL en force athlétique et au développé couché, classique ou équipé.'
		}
	},

	oneRepMax: {
		title: 'Calcul 1RM : calculateur de RM gratuit, kg et lb — eassy',
		description:
			'Calcul du 1RM en musculation à partir d’une série de 1 à 12 répétitions. Formule d’Epley, comparée à celles de Brzycki et de Lombardi. En kg et en lb.',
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
		toWarmUp:
			'Pour monter jusqu’à ta charge de travail, le <a href="{href}">calculateur d’échauffement</a> te donne les séries d’approche.',
		toRpe:
			'Tu t’entraînes au RPE ? Le <a href="{href}">tableau RPE</a> transforme ton 1RM en charge pour chaque nombre de répétitions et chaque RPE.',
		toScore:
			'Tu fais du powerlifting ? Additionne ton squat, ton développé couché et ton soulevé de terre : le <a href="{href}">calculateur DOTS</a> compare ce total à celui d’athlètes de tous les poids de corps.',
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
			'Entre une charge cible : le calculateur indique les disques à mettre de chaque côté, selon tes disques et le poids de ta barre. En kg et en lb.',
		ldDescription:
			'Calcule quels disques mettre de chaque côté d’une barre pour n’importe quelle charge cible, en kg ou en lb, selon ta barre et tes disques.',
		eyebrow: 'Calculateur de disques',
		claim: ['Le poids voulu.', 'Chargé comme il faut.'],
		lead: 'Entre le poids que tu veux sur la barre. Le calculateur affiche <strong>les disques à charger de chaque côté</strong>, selon ta barre et les disques de ta salle.',
		toOneRepMax:
			'Tu connais ton max ? Le <a href="{href}">calculateur de 1RM</a> donne ta charge à chaque pourcentage.',
		toWarmUp:
			'Tu montes vers une série lourde ? Le <a href="{href}">calculateur d’échauffement</a> te donne les séries pour y arriver.',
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

	warmUp: {
		title: 'Calculateur d’échauffement musculation : séries d’approche, kg et lb — eassy',
		description:
			'Entre ta charge de travail et obtiens tes séries d’échauffement depuis la barre à vide, arrondies à tes disques, avec le chargement par côté. En kg et lb.',
		ldDescription:
			'Calcule les séries d’échauffement pour n’importe quelle charge de travail, depuis la barre à vide et arrondies à tes disques, en kg ou en lb.',
		eyebrow: 'Calculateur d’échauffement',
		claim: ['Monte par paliers.', 'Puis passe au lourd.'],
		lead: 'Entre la charge de tes séries de travail. Tu obtiens les <strong>séries d’approche pour y arriver</strong>, depuis la barre à vide, chacune arrondie à un poids que tu peux charger.',
		toOneRepMax:
			'Tu travailles en pourcentages de ton max ? Le <a href="{href}">calculateur de 1RM</a> te donne la charge qui correspond à chacun.',
		why: {
			title: ['Prépare le geste.', 'Palier par palier.'],
			intro:
				'Quelques séries sur le mouvement lui-même, plus lourdes et plus courtes à chaque palier, t’amènent à ta première série de travail le geste calé et sans fatigue.',
			steps: [
				{
					title: 'Commence barre à vide.',
					text: 'Deux séries faciles avec la barre seule calent le geste et chauffent les articulations sur toute l’amplitude.'
				},
				{
					title: 'Plus lourd, moins de répétitions.',
					text: 'À chaque palier, la charge monte et les répétitions baissent : tu t’habitues au poids sans gaspiller l’énergie de tes séries de travail.'
				},
				{
					title: 'Peu de repos, puis au travail.',
					text: 'Une minute environ entre les séries d’échauffement suffit. Avant ta première série de travail, prends ton repos habituel.'
				}
			]
		},
		questions: [
			{
				q: 'Combien de séries d’échauffement faire ?',
				a: 'Trois à cinq pour la plupart des pratiquants. Le calculateur commence par deux séries barre à vide, puis en ajoute jusqu’à trois à 40, 60 et 80 % de ta charge de travail. Avec une charge légère, il y en a moins, car certains paliers tomberaient sur le même poids.'
			},
			{
				q: 'Les séries d’échauffement comptent-elles dans le volume ?',
				a: 'En général, non. Elles sont assez légères et courtes pour ne pas te fatiguer : la plupart des pratiquants ne comptent que leurs séries de travail.'
			},
			{
				q: 'Pourquoi pas exactement 40, 60 et 80 % ?',
				a: 'Chaque charge est arrondie à la plus proche que tu peux charger avec ta barre et tes disques. Il reprend les disques choisis dans le calculateur de disques : s’il t’en manque un, les séries changent.'
			},
			{
				q: 'Faut-il s’échauffer avant chaque exercice ?',
				a: 'Fais une montée complète avant le premier mouvement lourd de la séance et avant chaque exercice qui sollicite d’autres muscles. Si les muscles sont déjà chauds, une ou deux séries vers 60 et 80 % suffisent en général.'
			},
			{
				q: 'Et si ma charge de travail dépasse à peine la barre ?',
				a: 'Alors la barre est ton échauffement. Fais une ou deux séries avec, puis commence.'
			}
		],
		app: {
			title: ['Enregistre ton échauffement.', 'Seul le travail compte.'],
			text: '<strong>Marque une série comme échauffement dans eassy</strong>, sur iPhone ou Apple Watch : elle n’entre ni dans ton volume d’entraînement ni dans le calcul de ta récupération.'
		},
		calc: {
			label: 'Calculateur d’échauffement',
			yourLift: 'Ton mouvement',
			working: 'Charge de travail',
			less: 'Moins de poids',
			more: 'Plus de poids',
			platesNote: 'Les disques sont ceux choisis dans le <a href="{href}">calculateur de disques</a>.',
			ramp: 'Séries d’échauffement',
			weight: 'Poids',
			reps: 'Rép.',
			eachSide: 'De chaque côté',
			emptyBar: 'Barre à vide',
			workSets: 'Séries de travail',
			barOnly: 'Aucun disque',
			openPlates: 'Disques pour {weight} dans le calculateur de disques',
			empty: 'Entre la charge de tes séries de travail.',
			tooHeavy: 'C’est au-delà de tous les records. Entre au maximum {max} {unit}.',
			atBar: '{working}, ce n’est pas plus que la barre elle-même. Fais une ou deux séries barre à vide, puis commence.',
			short: '<strong>Il manque {short} pour {working}.</strong> {total} est le poids le plus proche que tu puisses charger avec tes disques : les séries montent jusque-là.',
			howTo: 'Récupère une minute environ entre les séries d’échauffement. Choisis une série pour l’ouvrir dans le calculateur de disques.'
		}
	},

	rpe: {
		title: 'Tableau RPE et RIR : % du 1RM de 1 à 12 répétitions — eassy',
		description:
			'Tableau RPE et RIR de 1 à 12 répétitions : le pourcentage de ton 1RM selon la formule d’Epley. Entre ton 1RM pour obtenir les charges en kg ou en lb.',
		ldDescription:
			'Un tableau RPE et RIR qui convertit répétitions et réserve en pourcentage de ton 1RM, et en charges à partir de ton 1RM, en kg ou en lb.',
		eyebrow: 'Tableau RPE',
		claim: ['Évalue ta série.', 'Trouve ta charge.'],
		lead: 'Choisis tes répétitions et combien tu en gardes en réserve. Le tableau te donne <strong>la part de ton 1RM que demande cette série</strong>, et la charge elle-même une fois ton 1RM entré.',
		toOneRepMax:
			'Tu ne connais pas ton 1RM ? Le <a href="{href}">calculateur de 1RM</a> l’estime à partir d’une série difficile et te ramène ici avec.',
		read: {
			title: ['Compte ce qui reste.', 'Pas ce que tu ressens.'],
			intro:
				'Ici, le RPE porte sur une seule série et se compte en répétitions qu’il te restait quand tu as reposé la barre. Le RIR, c’est le même chiffre pris à l’envers.',
			steps: [
				{
					tag: 'RPE',
					title: 'La réserve, notée sur 10.',
					text: 'RPE 10 : plus rien. 9 : il restait une répétition ; 8 : deux. Un demi-point, comme 8,5, veut dire « peut-être une de plus ».'
				},
				{
					tag: 'RIR',
					title: 'Répétitions en réserve.',
					text: 'Le RIR compte ces répétitions directement : RPE 8, c’est RIR 2. Chaque colonne affiche les deux, donc tout programme se lit dans le même tableau.'
				},
				{
					tag: 'Mode d’emploi',
					title: 'La ligne, puis la colonne.',
					text: 'Trouve tes répétitions à gauche et le RPE de ton programme en haut. À leur croisement, le pourcentage de ton 1RM à charger.'
				}
			]
		},
		source: {
			title: 'D’où viennent les chiffres.',
			intro:
				'Chaque case additionne les répétitions faites et celles qui restaient, puis passe le total dans la formule d’Epley, celle du calculateur de 1RM.',
			expression: '% du 1RM = 1 ÷ (1 + (rép. + RIR) ÷ 30)',
			caveat:
				'Une répétition jusqu’à l’échec, c’est 100 %. Epley est le moins précis sur les singles, où il donne quelques points de moins que d’autres tableaux, et là où répétitions et RIR dépassent 12 au total. Prends ces cases comme point de départ et laisse le dernier mot à la barre.',
			refs: [
				'Epley B. <em>Poundage chart.</em> Boyd Epley Workout. Lincoln, NE: Body Enterprises; 1985.',
				'Helms ER, Cronin J, Storey A, Zourdos MC. <em>Application of the repetitions in reserve-based rating of perceived exertion scale for resistance training.</em> Strength and Conditioning Journal. 2016;38(4):42–49.'
			]
		},
		questions: [
			{
				q: 'C’est quoi le RPE en musculation ?',
				a: 'Rate of Perceived Exertion, l’effort perçu : la difficulté d’une série, sur une échelle de 1 à 10. En force, on le mesure en répétitions en réserve : RPE 10 est une série jusqu’à l’échec, RPE 8 en laisse deux en réserve.'
			},
			{
				q: 'Quelle différence entre RPE et RIR ?',
				a: 'Ils mesurent la même chose par les deux bouts. Le RIR compte les répétitions qu’il te restait ; le RPE, c’est 10 moins ce chiffre. RPE 7 = RIR 3.'
			},
			{
				q: 'À quel RPE m’entraîner ?',
				a: 'La plupart des séries de travail se font entre RPE 7 et 9 : assez dur pour progresser en force, avec une ou deux répétitions en réserve pour garder une bonne technique et récupérer avant la séance suivante. Garde le RPE 10 pour un test de temps en temps.'
			},
			{
				q: 'Pourquoi d’autres tableaux RPE donnent-ils des chiffres un peu différents ?',
				a: 'Chaque tableau vient d’une formule ou de données différentes. Celui-ci utilise Epley pour concorder avec notre calculateur de 1RM ; d’autres, comme celui de Reactive Training Systems, donnent quelques points de plus sur les singles. L’écart est plus petit que les variations de ta force d’un jour à l’autre.'
			},
			{
				q: 'Comment évaluer mon RPE pendant une série ?',
				a: 'En reposant la barre, demande-toi combien de répétitions propres tu aurais encore pu faire. Au début, on sous-estime souvent ce qui reste : filme quelques séries ou va jusqu’à l’échec de temps en temps pour te calibrer.'
			}
		],
		app: {
			title: ['Note ta séance.', 'eassy choisit la charge suivante.'],
			text: '<strong>Après chaque séance dans eassy, note la difficulté ressentie</strong> sur l’échelle d’effort d’Apple, de 0 à 10. C’est une seule note pour toute la séance, pas pour chaque série, et la Progression intelligente s’en sert : après une journée au maximum, elle garde ta charge ; après une séance facile, elle ajoute un peu.'
		},
		calc: {
			label: 'Tableau RPE',
			yourMax: 'Ton 1RM',
			less: 'Moins de poids',
			more: 'Plus de poids',
			empty: 'Entre ton 1RM pour voir les charges. En attendant, le tableau affiche le % du 1RM.',
			filled: 'Charges arrondies à {step} {unit}, une paire des plus petits disques.',
			tooHeavy: 'C’est au-delà de tous les records. Entre au maximum {max} {unit}.',
			legend: 'Répétitions à gauche, RPE et RIR en haut.',
			caption: 'Pourcentage du 1RM selon les répétitions et le RPE',
			rpe: 'RPE',
			rir: 'RIR',
			openPlates: 'Disques pour {weight} dans le calculateur de disques',
			foot: 'Le <a href="{href}">calculateur de disques</a> te montre les disques pour chacune de ces charges.'
		}
	},

	strength: {
		names: { wilks: 'Wilks', wilks2: 'Wilks2', dots: 'DOTS', ipfGl: 'IPF GL' },
		calc: {
			sex: 'Sexe',
			men: 'Hommes',
			women: 'Femmes',
			equipment: 'Équipement',
			classic: 'Classique',
			equipped: 'Équipé',
			event: 'Épreuve',
			powerlifting: 'Force athlétique',
			benchOnly: 'Développé couché',
			bodyweight: 'Poids de corps',
			total: 'Total',
			bench: 'Développé couché',
			singleLift:
				'Conçu pour le total squat, développé couché et soulevé de terre. Si tu entres un seul mouvement, tu obtiens le score de ce mouvement.',
			benchNote: 'Pour une compétition de développé couché, choisis l’épreuve Développé couché et entre ton meilleur essai.',
			bodyweightTooHeavy: 'Entre un poids de corps de {max} {unit} au maximum.',
			totalTooHeavy: 'C’est au-delà de tous les records. Entre au maximum {max} {unit}.',
			others: 'Le même total avec les autres formules',
			ipfGlDefault: 'Force athlétique classique'
		},
		table: {
			coefficient: 'Coefficient'
		},
		app: {
			title: ['Chaque mouvement suivi.', 'Ton total qui monte.'],
			text: '<strong>eassy garde un 1RM estimé et ta meilleure charge pour chaque exercice</strong>, squat, développé couché et soulevé de terre compris, et signale chaque série qui bat ton record. L’app ne calcule pas de score pour ton total : cette page s’en charge, à partir des chiffres que suit eassy.'
		},
		wilks: {
			name: 'Calculateur Wilks',
			title: 'Calculateur Wilks : score Wilks et Wilks2, kg et lb — eassy',
			description:
				'Calcule ton score Wilks à partir du sexe, du poids de corps et du total, avec le score Wilks2 de 2020 à côté. Coefficients publiés, kg et lb, sans inscription.',
			ldDescription:
				'Un calculateur Wilks qui note un total de force athlétique selon le sexe et le poids de corps, avec la formule Wilks d’origine et avec Wilks2 (2020).',
			eyebrow: 'Calculateur Wilks',
			claim: ['Le plus lourd n’est pas le plus fort.', 'Wilks dit qui l’est.'],
			lead: 'Entre ton poids de corps et ton total. Wilks <strong>compare ton total à celui des athlètes de tous les poids de corps</strong> : un athlète de 60 kg et un de 120 kg peuvent figurer dans un même classement.',
			scale: {
				title: ['Un seul chiffre,', 'toutes les catégories.'],
				intro:
					'Les athlètes plus lourds soulèvent plus, mais pas en proportion de leur gabarit. Wilks multiplie ton total par un coefficient qui diminue quand le poids de corps augmente : le score reflète ta force rapportée à ton gabarit.',
				steps: [
					{
						tag: 'Wilks',
						title: 'Le classique, depuis 1995.',
						text: 'La formule de Robert Wilks a servi à désigner le meilleur athlète de l’IPF jusqu’à fin 2018, et la plupart des fédérations, des records et des forums la citent encore.'
					},
					{
						tag: 'Wilks2',
						title: 'La mise à jour de 2020.',
						text: 'En 2020, Wilks a rééquilibré ses coefficients pour mieux aligner les hommes et les femmes, et les catégories les plus légères et les plus lourdes, sur celles du milieu. L’échelle est plus haute : ne compare un Wilks2 qu’avec un autre Wilks2.'
					},
					{
						tag: 'Mode d’emploi',
						title: 'Pour comparer, pas pour noter.',
						text: 'Un score n’a de sens qu’à côté d’autres scores de la même formule : ta dernière compétition, un partenaire d’entraînement, un classement. Il ne dit rien de tes mouvements pris isolément.'
					}
				]
			},
			source: {
				title: 'D’où viennent les chiffres.',
				intro:
					'Les deux versions divisent un nombre fixe par un polynôme de ton poids de corps x, en kg, puis multiplient le résultat par ton total en kg. Les valeurs en lb sont d’abord converties.',
				expressions: [
					'Wilks = total × 500 ÷ (a + bx + cx² + dx³ + ex⁴ + fx⁵)',
					'Wilks2 = total × 600 ÷ (a + bx + cx² + dx³ + ex⁴ + fx⁵)'
				],
				caveat:
					'Les polynômes dérapent aux extrêmes, donc le poids de corps est borné : de 40 à 201,9 kg pour les hommes et de 26,51 à 154,53 kg pour les femmes avec Wilks, de 40 à 200,95 kg et de 40 à 150,95 kg avec Wilks2. En dehors, tu obtiens le score à la borne la plus proche.',
				refs: [
					'Wilks R. <em>Wilks formula.</em> Adoptée par l’International Powerlifting Federation et utilisée jusqu’à fin 2018.',
					'Wilks R. <em>Wilks Formula 2 released.</em> Powerlifting Australia; 28 février 2020.',
					'Vanderburgh PM, Batterham AM. <em>Validation of the Wilks powerlifting formula.</em> Medicine &amp; Science in Sports &amp; Exercise. 1999;31(12):1869–1875.'
				]
			},
			questions: [
				{
					q: 'C’est quoi le score Wilks ?',
					a: 'Un total de force athlétique ajusté selon le poids de corps et le sexe, pour comparer des athlètes de gabarits différents. Ton total est multiplié par un coefficient tiré de la formule Wilks, qui diminue quand le poids de corps augmente.'
				},
				{
					q: 'Comment calculer mon score Wilks ?',
					a: 'Additionne tes meilleurs squat, développé couché et soulevé de terre, puis entre ce total avec ton poids de corps et ton sexe. Le calculateur trouve ton coefficient et le multiplie par le total, en kg ou en lb.'
				},
				{
					q: 'Quelle différence entre Wilks et Wilks2 ?',
					a: 'Wilks2 est la révision de 2020 de Robert Wilks. Ses nouveaux coefficients rapprochent les hommes et les femmes, et les athlètes les plus légers et les plus lourds, et il utilise 600 au lieu de 500 : ses scores sont donc plus élevés. Les deux échelles ne se mélangent pas.'
				},
				{
					q: 'L’IPF utilise-t-elle encore Wilks ?',
					a: 'Non. L’IPF a utilisé Wilks jusqu’à fin 2018, puis les IPF Points en 2019, et désigne ses meilleurs athlètes avec l’IPF GL depuis 2020. Beaucoup d’autres fédérations utilisent encore Wilks ou DOTS.'
				},
				{
					q: 'Puis-je utiliser Wilks pour un seul mouvement ?',
					a: 'La formule a été conçue pour le total des trois mouvements, mais le calcul marche de la même façon sur un seul : tu peux entrer ton développé couché ou ton soulevé de terre pour comparer ce mouvement. Compare-le uniquement avec d’autres scores sur un seul mouvement.'
				}
			]
		},
		dots: {
			name: 'Calculateur DOTS',
			title: 'Calculateur DOTS : score DOTS en powerlifting, kg et lb — eassy',
			description:
				'Calcule ton score DOTS à partir du sexe, du poids de corps et du total, avec Wilks et IPF GL à côté. Coefficients publiés, kg et lb, sans inscription.',
			ldDescription:
				'Un calculateur DOTS qui note un total de force athlétique selon le sexe et le poids de corps, avec les coefficients DOTS publiés.',
			eyebrow: 'Calculateur DOTS',
			claim: ['Ton total,', 'quel que soit ton poids.'],
			lead: 'Entre ton poids de corps et ton total. DOTS <strong>note ton total pour le comparer à celui d’athlètes de tous les gabarits</strong> : c’est le chiffre que les classements de powerlifting affichent à côté de chaque résultat.',
			scale: {
				title: ['La force rapportée au poids.', 'Pas la force brute.'],
				intro:
					'Un athlète plus lourd déplace plus de poids, mais moins par kilo de poids de corps. DOTS multiplie ton total par un coefficient qui baisse quand le poids de corps monte : le score reflète ta force rapportée à ton gabarit.',
				steps: [
					{
						tag: 'DOTS',
						title: 'Conçue pour remplacer Wilks.',
						text: 'La fédération allemande BVDK a lancé la formule DOTS après l’abandon de Wilks par l’IPF. Calée sur des résultats récents, c’est aujourd’hui le score qu’OpenPowerlifting affiche à côté de chaque compétition.'
					},
					{
						tag: 'Échelle',
						title: 'Proche de Wilks.',
						text: 'DOTS utilise la même échelle de 500 points que le Wilks d’origine : les deux chiffres restent proches, sans jamais être tout à fait identiques.'
					},
					{
						tag: 'Mode d’emploi',
						title: 'Pour comparer, pas pour noter.',
						text: 'Un score n’a de sens qu’à côté d’autres scores DOTS : ta dernière compétition, un partenaire d’entraînement, un classement. Il ne dit rien de tes mouvements pris isolément.'
					}
				]
			},
			source: {
				title: 'D’où viennent les chiffres.',
				intro:
					'DOTS divise 500 par un polynôme de ton poids de corps x, en kg, puis multiplie le résultat par ton total en kg. Les valeurs en lb sont d’abord converties.',
				expressions: ['DOTS = total × 500 ÷ (a + bx + cx² + dx³ + ex⁴)'],
				caveat:
					'Le poids de corps est borné à la plage de la formule : de 40 à 210 kg pour les hommes et de 40 à 150 kg pour les femmes. En dehors, tu obtiens le score à la borne la plus proche.',
				refs: [
					'Konertz T. <em>DOTS formula.</em> Bundesverband Deutscher Kraftdreikämpfer (BVDK).',
					'OpenPowerlifting. <em>Coefficients: DOTS.</em> openpowerlifting.org, l’archive ouverte des résultats de compétitions de powerlifting.'
				]
			},
			questions: [
				{
					q: 'C’est quoi le score DOTS ?',
					a: 'Un total de force athlétique ajusté selon le poids de corps et le sexe, pour comparer des athlètes de gabarits différents. Ton total est multiplié par un coefficient tiré de la formule DOTS, qui diminue quand le poids de corps augmente.'
				},
				{
					q: 'Que veut dire DOTS ?',
					a: 'Dynamic Objective Team Scoring. Son auteur, Tim Konertz, a raconté que le nom est venu en premier et que les mots ont été trouvés ensuite.'
				},
				{
					q: 'DOTS est-il meilleur que Wilks ?',
					a: 'DOTS a été calé sur des résultats plus récents et traite les athlètes les plus légers et les plus lourds de façon plus équilibrée que le Wilks d’origine. Aucun des deux n’est exact : utilise celui de ta fédération ou de ton classement.'
				},
				{
					q: 'Puis-je utiliser DOTS pour un seul mouvement ?',
					a: 'La formule a été conçue pour le total des trois mouvements, mais le calcul marche de la même façon sur un seul : tu peux entrer ton développé couché ou ton soulevé de terre pour comparer ce mouvement. Compare-le uniquement avec d’autres scores sur un seul mouvement.'
				}
			]
		},
		ipfGl: {
			name: 'Calculateur IPF GL',
			title: 'Calculateur IPF GL : points IPF GL, classique et équipé — eassy',
			description:
				'Calcule tes points IPF GL en force athlétique ou au développé couché, classique ou équipé, à partir du sexe, du poids de corps et du total. Coefficients officiels de l’IPF, kg et lb.',
			ldDescription:
				'Un calculateur IPF GL qui note un résultat de force athlétique ou de développé couché selon le sexe, le poids de corps et l’équipement, avec les coefficients publiés par l’IPF.',
			eyebrow: 'Calculateur IPF GL',
			claim: ['Le score de l’IPF.', 'Pour ton total.'],
			lead: 'Entre ton poids de corps et ton total, puis choisis classique ou équipé. L’IPF GL est <strong>la formule avec laquelle l’IPF classe ses meilleurs athlètes</strong>, sur les trois mouvements ou au développé couché seul.',
			scale: {
				title: ['Quatre formules', 'sous un même nom.'],
				intro:
					'L’IPF GL a des coefficients distincts pour les hommes et les femmes, en classique et en équipé, sur les trois mouvements ou au développé couché seul : chaque résultat est comparé à ceux d’athlètes qui ont concouru dans les mêmes conditions.',
				steps: [
					{
						tag: 'Classique ou équipé',
						title: 'Selon ton équipement.',
						text: 'Le classique, c’est le raw : genouillères, ceinture et bandes de poignets. L’équipé, c’est avec combinaison et maillot de développé couché, qui ajoutent du poids sur la barre : ils ont donc leurs propres coefficients.'
					},
					{
						tag: 'Échelle',
						title: 'Autour de 100 au sommet.',
						text: 'Les points sont sur une échelle d’environ 100. Les meilleurs résultats aux championnats du monde IPF tournent autour de 100, ou un peu au-dessus.'
					},
					{
						tag: 'Historique',
						title: 'En usage depuis 2020.',
						text: 'L’IPF a abandonné Wilks après 2018, utilisé les IPF Points pendant un an, et désigne ses meilleurs athlètes avec l’IPF GL depuis 2020.'
					}
				]
			},
			source: {
				title: 'D’où viennent les chiffres.',
				intro:
					'L’IPF GL divise 100 par une courbe de ton poids de corps x, en kg, puis multiplie le résultat par ton total en kg. Les valeurs en lb sont d’abord converties. A, B et C dépendent du sexe, de l’équipement et de l’épreuve.',
				expressions: ['IPF GL = total × 100 ÷ (A − B × e^(−C × x))'],
				caveat:
					'L’IPF ne note pas les athlètes de moins de 35 kg : le calculateur donne alors 0. Il n’y a pas de limite haute.',
				refs: [
					'International Powerlifting Federation. <em>IPF GL Coefficients.</em> 2020.',
					'OpenPowerlifting. <em>Coefficients: IPF GL (Goodlift).</em> openpowerlifting.org, vérifié sur les résultats des championnats du monde IPF 2019.'
				]
			},
			questions: [
				{
					q: 'C’est quoi les points IPF GL ?',
					a: 'La formule de l’IPF pour comparer des athlètes de poids de corps différents, utilisée pour désigner les meilleurs athlètes depuis 2020. Ton total est ramené, par des coefficients propres à ton sexe, ton équipement et ton épreuve, sur une échelle où les résultats de niveau mondial tournent autour de 100.'
				},
				{
					q: 'Que veut dire GL ?',
					a: 'Goodlift. L’IPF publie la formule sous le nom IPF GL, et on la trouve aussi sous le nom de points Goodlift ou points GL.'
				},
				{
					q: 'Classique ou équipé : que choisir ?',
					a: 'Classique si tu as soulevé en raw, avec au plus des genouillères, une ceinture et des bandes de poignets. Équipé si tu portais une combinaison de squat, une combinaison de soulevé de terre ou un maillot de développé couché.'
				},
				{
					q: 'Pourquoi mon score IPF GL est-il bien plus bas que mon Wilks ?',
					a: 'Ils ne sont pas sur la même échelle. Wilks et DOTS vont jusqu’à 500 et au-delà, l’IPF GL tourne autour de 100. Ne compare un IPF GL qu’avec d’autres IPF GL.'
				}
			]
		}
	},

	appClose: {
		eyebrow: 'eassy',
		alt: 'eassy sur Apple Watch et iPhone : la progression intelligente propose d’ajouter 5 lb au rowing barre buste penché, car l’objectif a été atteint la dernière fois.'
	}
};

export default fr;
