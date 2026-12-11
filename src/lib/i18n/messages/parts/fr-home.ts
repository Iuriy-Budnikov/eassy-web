/**
 * The homepage's copy in French (France), translated from en-home.ts
 * (docs/translation.md). Part of `fr`, as `home`.
 */
export default {
	meta: {
		title: 'eassy — Application de musculation pour iPhone et Apple Watch',
		description:
			'Application de musculation gratuite pour iPhone et Apple Watch. Enregistre tes séances, comprends ta forme et suis tes progrès dans le temps. Sans compte.',
		share: 'Suivi de musculation gratuit et épuré pour iPhone et Apple Watch.',
		ldDescription:
			'Une application de suivi de musculation pour iPhone et Apple Watch, avec forme d’entraînement, progression intelligente, modèles de séances et intégration Apple Santé.'
	},

	hero: {
		/** The badge over the headline. */
		badge: 'Gratuit pour iPhone et Apple Watch',
		title: ['Chaque répétition.', 'Au poignet.'],
		alt: 'eassy sur Apple Watch Ultra en pleine séance : la série 2 de développé incliné aux haltères est lancée, terminée, enregistrée à 10 répétitions à 60 lb, et le minuteur de repos démarre.',
		pricing: [
			'Gratuit sur l’App Store pour iPhone et Apple Watch.',
			'Pas de compte. Tes données restent sur ton iPhone.'
		]
	},

	highlights: {
		title: 'L’essentiel en bref.',
		label: 'Points forts',
		tablist: 'Liste des points forts',
		play: 'Lire la galerie des points forts',
		pause: 'Mettre en pause la galerie des points forts',
		replay: 'Revoir la galerie des points forts',
		cards: {
			wrist: {
				name: 'Tout au poignet',
				caption: 'Enregistre chaque série depuis ton poignet. Poids, répétitions et repos sur Apple Watch, avec {accent}.',
				accent: 'ta fréquence cardiaque en direct',
				alt: 'Un pratiquant en plein swing de kettlebell dans une salle en noir et blanc, au poignet une Apple Watch Ultra à bracelet Boucle rouge.'
			},
			readiness: {
				name: 'Forme d’entraînement',
				caption:
					'{accent} réunit sommeil, VFC, fréquence cardiaque au repos et charge récente en un seul score quotidien.',
				accent: 'La forme d’entraînement',
				alt: 'iPhone affichant l’écran Aujourd’hui d’eassy à 83 %, en Bonne forme, avec Hydratation et Équilibre d’entraînement en dessous.'
			},
			workout: {
				name: 'Toute la séance au poignet',
				caption: 'Choisis un modèle, enregistre chaque série, consulte le résumé. {accent}.',
				accent: 'Toute la séance se déroule sur l’Apple Watch',
				alt: 'Trois écrans d’Apple Watch Ultra tirés d’une même séance eassy : la liste des modèles, la prochaine série de développé couché à la barre et le résumé de la séance terminée.'
			},
			'next-set': {
				name: 'Série suivante',
				caption: 'Ta prochaine série t’attend au poignet, poids et répétitions prêts. {accent}.',
				accent: 'Un toucher suffit pour l’enregistrer',
				alt: 'Un pratiquant, l’avant-bras posé sur une barre entre deux séries, une Apple Watch Ultra au poignet qui affiche dans eassy la prochaine série de développé couché à la barre.'
			},
			progression: {
				name: 'Progression intelligente',
				caption: '{accent} propose de petites hausses de charge ou de répétitions quand tu les as méritées.',
				accent: 'La progression intelligente',
				alt: 'iPhone affichant une suggestion de la progression intelligente : +5 lb au rowing barre buste penché, 8 répétitions à 140 lb. La première série est cochée sur l’iPhone et, au même instant, enregistrée sur l’Apple Watch Ultra posée à côté, où le minuteur de repos démarre.'
			},
			effort: {
				name: 'Effort',
				caption: 'À la fin, note la difficulté ressentie. {accent} avec la séance.',
				accent: 'Ton effort est enregistré dans Apple Santé',
				alt: 'Deux Apple Watch Ultra après une séance, tournées l’une vers l’autre : le sélecteur Ajouter l’effort, qui passe de 5, Assez difficile, à 7 puis redescend à 3, et le résumé de la séance avec son bouton Ajouter l’effort.'
			},
			balance: {
				name: 'Équilibre d’entraînement',
				caption: '{accent} montre quand tu es dans la zone productive, ou quand tu forces trop.',
				accent: 'L’équilibre d’entraînement',
				alt: 'iPhone affichant l’équilibre d’entraînement à 0,88, dans la zone idéale, avec un graphique sur sept jours dans la bande optimale.'
			}
		}
	},

	closer: {
		title: 'Regarde de plus près.',
		more: 'En savoir plus sur eassy pour Apple Watch',
		label: 'Les moments d’une séance',
		stops: {
			start: {
				label: 'Départ',
				title: 'Choisis la séance du jour.',
				body: 'Tes modèles se synchronisent depuis l’iPhone, favoris en tête. Touches-en un et c’est parti, le téléphone toujours dans ton sac.',
				alt: 'La liste des modèles qui défile sur l’Apple Watch Ultra : Dos & biceps et Pectoraux & triceps force, sous Favoris.'
			},
			set: {
				label: 'Série',
				title: 'Chaque série, un toucher.',
				body: 'La série suivante t’attend avec son poids et ses répétitions. Ajuste l’un ou l’autre au poignet, puis valide-la.',
				alt: 'Une série sur l’Apple Watch Ultra : développé incliné aux haltères, série 2 à 10 répétitions et 60 lb, lancée puis confirmée.'
			},
			rest: {
				label: 'Repos',
				title: 'Le repos, chronométré.',
				body: 'Le minuteur de repos démarre dès qu’une série est enregistrée, à côté de ta fréquence cardiaque.',
				alt: 'Sur l’Apple Watch Ultra, la série est cochée et le minuteur de repos commence à tourner, à côté d’une fréquence cardiaque de 134.'
			},
			effort: {
				label: 'Effort',
				title: 'Note la difficulté ressentie.',
				body: 'Ajoute un score d’effort après la séance. Il est enregistré dans Apple Santé, avec la séance elle-même.',
				alt: 'Le sélecteur Ajouter l’effort sur l’Apple Watch Ultra, qui passe de 5, Assez difficile, à 7 puis redescend à 3.'
			},
			summary: {
				label: 'Terminé',
				title: 'Le bilan, aussitôt.',
				body: 'Durée, énergie, exercices, séries et volume dès la fin de la séance, qui est déjà en route vers ton iPhone.',
				alt: 'Le résumé de fin de séance sur l’Apple Watch Ultra, qui fait défiler durée, énergie, exercices, séries et volume.'
			}
		}
	},

	atmosphere: {
		recovery: 'La récupération fait partie du programme.',
		progress: 'Chaque série prépare la suivante.',
		close: 'Toi, tu t’entraînes. eassy s’occupe du reste.'
	},

	readiness: {
		eyebrow: 'Forme d’entraînement',
		title: 'Entraîne-toi selon ta récupération.',
		lead: 'Certains jours sont faits pour battre un record, d’autres pour tenir le cap. <strong>La forme d’entraînement résume ta récupération en un score quotidien</strong>, pour que tu saches à quoi t’en tenir avant la première série.',
		alt: 'L’écran Aujourd’hui d’eassy sur iPhone à 83 %, en Bonne forme ; le bouton ⓘ ouvre les Niveaux de forme d’entraînement, de Forme optimale au-dessus de 95 % jusqu’à Forme faible, puis se referme.',
		stat: 'signaux réunis en un score, chaque jour',
		signals: [
			{
				name: 'Sommeil, VFC et fréquence cardiaque au repos.',
				body: 'Lus dans Apple Santé et comparés à ta propre norme des semaines précédentes, pas à une moyenne de population.'
			},
			{
				name: 'Charge d’entraînement récente.',
				body: 'Ce que tes dernières séances t’ont demandé, d’après celles que tu enregistres dans eassy.'
			},
			{
				name: 'Elle ajuste le plan.',
				body: 'Les jours de forme faible, la progression intelligente maintient tes objectifs au lieu de te pousser.'
			},
			{
				name: 'Rien d’inventé.',
				body: 'Tant que l’historique ne suffit pas pour comparer, eassy indique qu’il construit ta base au lieu d’inventer un score.'
			}
		],
		note: 'La forme d’entraînement nécessite l’accès à Apple Santé et fonctionne au mieux avec l’Apple Watch. Sans eux, eassy enregistre et planifie quand même tes entraînements.'
	},

	progress: {
		eyebrow: 'Progrès',
		title: 'Ta force, en clair.',
		lead: 'Chaque série enregistrée complète le tableau. <strong>eassy en tire la suite à donner</strong> : plus de charge, plus de répétitions, ou le statu quo jusqu’à ce que tu sois prêt.',
		features: {
			progression: {
				eyebrow: 'Progression intelligente',
				title: 'Ajoute du poids quand tu l’as mérité.',
				body: 'Après cinq séances enregistrées, eassy commence à proposer de petites hausses de charge ou de répétitions, d’après ce que tu as réellement soulevé. Il maintient tes objectifs après une longue pause ou un jour de forme faible.',
				strong: 'C’est toujours toi qui décides.',
				alt: 'Une séance eassy sur iPhone : rowing barre buste penché à 140 lb avec une note de la progression intelligente, +5 lb parce que tu as atteint ton objectif la dernière fois ; un toucher ouvre l’explication.'
			},
			balance: {
				eyebrow: 'Équilibre d’entraînement',
				title: 'Sache quand pousser, maintenir ou récupérer.',
				body: 'L’équilibre d’entraînement compare ta charge récente à celle à laquelle ton corps s’est adapté, et indique si tu es en Optimal, en Désentraînement ou à risque plus élevé.',
				strong: 'La tendance, pas le jour.',
				alt: 'L’écran Équilibre d’entraînement sur iPhone : un doigt parcourt le graphique sur sept jours, jour après jour, de 1,17 à 1,28 puis à 0,88 dans la bande optimale.'
			},
			trends: {
				eyebrow: 'Tendances',
				title: 'Tes progrès, sans le bruit.',
				body: 'Charge, volume, durée et énergie par semaine, par mois ou par année, chaque période face à la précédente. Les séances d’Apple Santé complètent le reste.',
				strong: 'Prends du recul sans perdre le fil.',
				alt: 'L’écran Tendances sur iPhone, par mois : volume, durée, énergie et charge d’entraînement touchés tour à tour, le graphique se redessinant à chaque fois face au mois précédent.'
			}
		}
	},

	stats: {
		title: ['Tout ce qu’il faut pour t’entraîner.', 'Rien de superflu.'],
		atLeast: '{n}+',
		price: '0 €',
		templates: 'modèles de séances pour démarrer',
		exercises: 'exercices dans la bibliothèque',
		free: 'pour la télécharger et l’utiliser',
		accounts: 'compte à créer'
	},

	privacy: {
		eyebrow: 'Confidentialité',
		title: 'Ton entraînement t’appartient.',
		lead: 'Pas de compte, pas d’inscription. <strong>Ton historique de séances, tes modèles et ton profil restent sur ton iPhone</strong>, pas dans un cloud eassy, et nous n’en recevons jamais de copie. Apple Santé n’est lu qu’avec ton autorisation, et les quelques données d’utilisation anonymes que l’app envoie n’incluent jamais tes données de santé ni le nom de tes séances. Tu peux les désactiver.',
		link: 'Lire la politique de confidentialité'
	},

	faq: {
		title: 'Des questions ? Des réponses.',
		groups: [
			{
				title: 'Avant de télécharger',
				items: [
					{ q: 'Combien coûte eassy ?', a: 'eassy est gratuit, au téléchargement comme à l’utilisation.' },
					{
						q: 'Faut-il une Apple Watch ?',
						a: 'Non. eassy fonctionne entièrement sur iPhone. L’Apple Watch ajoute le suivi des séances au poignet et garde ta séance synchronisée.'
					},
					{ q: 'Faut-il créer un compte ?', a: 'Non. Aucune inscription, aucun compte.' }
				]
			},
			{
				title: 'Ta première semaine',
				items: [
					{
						q: 'Qu’est-ce que la forme d’entraînement ?',
						a: 'Un score quotidien qui combine ta charge d’entraînement récente, ton sommeil, ta VFC et ta fréquence cardiaque au repos pour indiquer à quel point tu es prêt à t’entraîner.'
					},
					{
						q: 'Qu’est-ce que l’équilibre d’entraînement ?',
						a: 'Il compare ta charge d’entraînement récente à celle à laquelle ton corps s’est adapté, pour que tu voies quand tu es dans une zone productive ou quand tu forces trop.'
					},
					{
						q: 'eassy augmente-t-il mes charges automatiquement ?',
						a: 'La progression intelligente peut proposer de petites hausses de charge ou de répétitions d’après tes séances précédentes. Tu gardes toujours la main.'
					},
					{
						q: 'Puis-je utiliser mes propres programmes ?',
						a: 'Oui. Crée tes propres modèles, modifie exercices, séries et répétitions, construis des supersets et réutilise-les à chaque entraînement.'
					}
				]
			},
			{
				title: 'Tes données',
				items: [
					{
						q: 'eassy fonctionne-t-il avec Apple Santé ?',
						a: 'Oui. eassy peut importer des séances et utiliser les données de santé que tu autorises pour alimenter la forme d’entraînement, les graphiques de fréquence cardiaque ou l’équilibre d’entraînement.'
					},
					{
						q: 'Où sont stockées mes données ?',
						a: 'Tes données de séances et de santé restent sur ton appareil. eassy n’a besoin ni d’un stockage cloud ni d’un compte pour fonctionner.'
					}
				]
			}
		],
		more: 'Autre chose ? <a href="{support}">Contacte l’assistance</a>.'
	},

	cta: {
		/** The giant link to the App Store: at rest, then on hover. */
		big: ['Essaie eassy', 'C’est gratuit'],
		title: ['Moins d’app.', 'Plus d’entraînement.'],
		lead: 'Gratuit sur l’App Store pour iPhone et Apple Watch.',
		meta: 'Pas de compte. Tes données restent sur ton iPhone.'
	}
};
