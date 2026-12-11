/**
 * The homepage's copy in Spanish (Spain), translated from en-home.ts
 * (docs/translation.md). Part of `es`, as `home`.
 */
export default {
	meta: {
		title: 'eassy — Menos app. Más entreno.',
		description:
			'App de gimnasio gratis para iPhone y Apple Watch: registra tus entrenamientos de fuerza, conoce tu preparación y sigue tu progreso. Sin cuenta.',
		share: 'Registro de entrenamientos de fuerza, gratis y sin distracciones, para iPhone y Apple Watch.',
		ldDescription:
			'Una app para registrar entrenamientos de fuerza en iPhone y Apple Watch, con preparación para entrenar, Smart Progression, plantillas de entrenamiento e integración con Apple Health.'
	},

	hero: {
		/** The badge over the headline. */
		badge: 'Gratis para iPhone y Apple Watch',
		title: ['Cada repetición.', 'En tu muñeca.'],
		alt: 'eassy en un Apple Watch Ultra en pleno entrenamiento: la serie 2 de press inclinado con mancuernas empieza, termina y queda registrada con 10 repeticiones con 60 lb, y arranca el temporizador de descanso.',
		pricing: [
			'Gratis en el App Store para iPhone y Apple Watch.',
			'Sin cuenta. Tus datos se quedan en tu iPhone.'
		]
	},

	highlights: {
		title: 'Lo más destacado.',
		label: 'Lo más destacado',
		tablist: 'Pestañas de lo más destacado',
		play: 'Reproducir la galería de lo más destacado',
		pause: 'Pausar la galería de lo más destacado',
		replay: 'Volver a reproducir la galería de lo más destacado',
		cards: {
			wrist: {
				name: 'Registra desde la muñeca',
				caption: 'Registra cada serie desde la muñeca. Peso, repeticiones y descanso en el Apple Watch, con {accent}.',
				accent: 'tu frecuencia cardíaca en directo',
				alt: 'Un deportista en pleno swing con kettlebell en un gimnasio en blanco y negro, con un Apple Watch Ultra de correa Loop roja en la muñeca.'
			},
			readiness: {
				name: 'Preparación para entrenar',
				caption:
					'{accent} convierte el sueño, la VFC, la frecuencia cardíaca en reposo y la carga reciente en una sola puntuación diaria.',
				accent: 'La preparación para entrenar',
				alt: 'iPhone con la pantalla Hoy de eassy al 83 % de preparación alta, con Hidratación y Equilibrio de entrenamiento debajo.'
			},
			workout: {
				name: 'Todo el entreno en la muñeca',
				caption: 'Elige una plantilla, registra cada serie y consulta el resumen. {accent}.',
				accent: 'El entrenamiento entero funciona en el Apple Watch',
				alt: 'Tres pantallas del Apple Watch Ultra de un mismo entrenamiento en eassy: la lista de plantillas, la siguiente serie de press de banca con barra y el resumen del entrenamiento terminado.'
			},
			'next-set': {
				name: 'Siguiente serie',
				caption: 'Tu siguiente serie te espera en la muñeca, con el peso y las repeticiones listos. {accent}.',
				accent: 'Un toque y queda registrada',
				alt: 'Un deportista apoya el antebrazo en una barra entre series, con un Apple Watch Ultra en la muñeca que muestra en eassy la siguiente serie de press de banca con barra.'
			},
			progression: {
				name: 'Smart Progression',
				caption: '{accent} te sugiere pequeños aumentos razonables de peso o repeticiones cuando te los has ganado.',
				accent: 'Smart Progression',
				alt: 'iPhone con una sugerencia de Smart Progression de +5 lb en remo con barra: 8 repeticiones con 140 lb. La primera serie se marca en el iPhone y, en ese mismo instante, queda registrada en el Apple Watch Ultra que hay al lado, donde arranca el temporizador de descanso.'
			},
			effort: {
				name: 'Esfuerzo',
				caption: 'Valora lo duro que ha sido al terminar. {accent} junto con el entrenamiento.',
				accent: 'Tu esfuerzo se guarda en Apple Health',
				alt: 'Dos Apple Watch Ultra después de un entrenamiento, girados el uno hacia el otro: el selector de Añadir esfuerzo pasa de 5 a 7 y baja a 3, y el resumen del entrenamiento muestra su botón Añadir esfuerzo.'
			},
			balance: {
				name: 'Equilibrio de entrenamiento',
				caption: '{accent} te muestra si estás en el rango productivo o si te estás pasando.',
				accent: 'El equilibrio de entrenamiento',
				alt: 'iPhone con el equilibrio de entrenamiento en 0,88, en su punto óptimo, y una gráfica de siete días dentro de la franja óptima.'
			}
		}
	},

	closer: {
		title: 'Míralo más de cerca.',
		more: 'Más sobre eassy en el Apple Watch',
		label: 'Momentos de un entrenamiento',
		stops: {
			start: {
				label: 'Empezar',
				title: 'Elige el entreno de hoy.',
				body: 'Tus plantillas se sincronizan desde el iPhone, con las favoritas primero. Toca una y ya estás entrenando, con el móvil todavía en la mochila.',
				alt: 'La lista de plantillas en el Apple Watch Ultra desplazándose: Espalda y bíceps y Pecho y tríceps fuerza, en Favoritos.'
			},
			set: {
				label: 'Serie',
				title: 'Cada serie, un toque.',
				body: 'La siguiente serie te espera con su peso y sus repeticiones. Ajusta lo que quieras desde la muñeca y márcala como hecha.',
				alt: 'Una serie en el Apple Watch Ultra: press inclinado con mancuernas, serie 2 de 10 repeticiones con 60 lb, iniciada y confirmada.'
			},
			rest: {
				label: 'Descanso',
				title: 'El descanso, cronometrado.',
				body: 'El temporizador de descanso arranca en cuanto registras una serie, junto a tu frecuencia cardíaca.',
				alt: 'En el Apple Watch Ultra la serie queda marcada y el temporizador de descanso empieza a contar, junto a una frecuencia cardíaca de 134.'
			},
			effort: {
				label: 'Esfuerzo',
				title: 'Valora lo duro que ha sido.',
				body: 'Añade una puntuación de esfuerzo al terminar. Se guarda en Apple Health junto con el entrenamiento.',
				alt: 'El selector de Añadir esfuerzo en el Apple Watch Ultra pasa de 5 a 7 y baja a 3.'
			},
			summary: {
				label: 'Hecho',
				title: 'Mira lo que has hecho.',
				body: 'Tiempo, energía, ejercicios, series y volumen en cuanto terminas, y el entrenamiento ya va camino de tu iPhone.',
				alt: 'El resumen posentrenamiento en el Apple Watch Ultra recorre el tiempo, la energía, los ejercicios, las series y el volumen.'
			}
		}
	},

	atmosphere: {
		recovery: 'Recuperarse también forma parte del plan.',
		progress: 'Cada serie prepara la siguiente.',
		close: 'Tú vienes a entrenar. eassy se encarga del resto.'
	},

	readiness: {
		eyebrow: 'Preparación para entrenar',
		title: 'Entrena según tu recuperación.',
		lead: 'Hay días para batir marcas y días para mantenerse. <strong>La preparación para entrenar convierte tu recuperación en una puntuación diaria</strong>, para que sepas qué día toca antes de la primera serie.',
		alt: 'La pantalla Hoy de eassy en el iPhone al 83 % de preparación alta; el botón ⓘ abre Niveles de preparación para entrenar, de Óptima, por encima del 95 %, hasta Baja, y se vuelve a cerrar.',
		stat: 'señales en una sola puntuación, cada día',
		signals: [
			{
				name: 'Sueño, VFC y frecuencia cardíaca en reposo.',
				body: 'Se leen de Apple Health y se comparan con lo que es normal para ti en las semanas anteriores, no con una media de la población.'
			},
			{
				name: 'Carga de entrenamiento reciente.',
				body: 'Lo que te han exigido tus últimas sesiones, según los entrenamientos que registras en eassy.'
			},
			{
				name: 'Cambia el plan.',
				body: 'En un día de preparación baja, Smart Progression mantiene tus objetivos en lugar de apretarte.'
			},
			{
				name: 'Nada de suposiciones.',
				body: 'Hasta que haya historial suficiente para comparar, eassy te indica que está creando tu base en lugar de inventarse una puntuación.'
			}
		],
		note: 'La preparación necesita acceso a Apple Health y funciona mejor con el Apple Watch. Sin ellos, eassy sigue registrando y planificando tus entrenamientos.'
	},

	progress: {
		eyebrow: 'Progreso',
		title: 'Tu fuerza, a la vista.',
		lead: 'Cada serie que registras suma. <strong>eassy convierte tu historial en el siguiente paso</strong>: más peso, más repeticiones o lo mismo otra vez hasta que estés listo.',
		features: {
			progression: {
				eyebrow: 'Smart Progression',
				title: 'Sube el peso cuando te lo ganes.',
				body: 'Tras cinco entrenamientos registrados, eassy empieza a sugerirte pequeños aumentos razonables de peso o repeticiones a partir de lo que has levantado de verdad. Tras un parón largo o en un día de preparación baja, mantiene la carga.',
				strong: 'Tú siempre decides.',
				alt: 'Un entrenamiento de eassy en el iPhone: remo con barra con 140 lb y una nota de Smart Progression, +5 lb porque la última vez alcanzaste el objetivo; al tocarla se abre la explicación.'
			},
			balance: {
				eyebrow: 'Equilibrio de entrenamiento',
				title: 'Cuándo apretar, mantener o recuperar.',
				body: 'El equilibrio de entrenamiento compara tu carga reciente con la carga a la que se ha adaptado tu cuerpo, y te indica si estás en Óptimo, en Desentrenamiento o con un riesgo más alto.',
				strong: 'La tendencia, no el día.',
				alt: 'La pantalla Equilibrio de entrenamiento en el iPhone: un dedo recorre día a día la gráfica de siete días, de 1,17 a 1,28 y luego a 0,88, dentro de la franja óptima.'
			},
			trends: {
				eyebrow: 'Tendencias',
				title: 'Tu progreso, sin ruido.',
				body: 'Carga, volumen, duración y energía por semana, mes o año, cada periodo junto al anterior. Los entrenamientos de Apple Health completan el resto.',
				strong: 'Mira el conjunto sin perder el hilo.',
				alt: 'La pantalla Tendencias en el iPhone, por meses: se tocan por turnos el volumen, la duración, la energía y la carga de entrenamiento, y la gráfica se redibuja para cada uno frente al mes anterior.'
			}
		}
	},

	stats: {
		title: ['Todo lo que necesitas para entrenar.', 'Y nada más.'],
		atLeast: '+{n}',
		price: '0 €',
		templates: 'plantillas de entrenamiento para empezar',
		exercises: 'ejercicios en la biblioteca',
		free: 'por descargarla y usarla',
		accounts: 'cuentas que crear'
	},

	privacy: {
		eyebrow: 'Privacidad',
		title: 'Tus entrenamientos son solo tuyos.',
		lead: 'Sin cuenta y sin registro. <strong>Tu historial de entrenamientos, tus plantillas y tu perfil están en tu iPhone</strong>, no en una nube de eassy, y nunca recibimos una copia. Apple Health solo se lee con tu permiso, y los pocos datos de uso anónimos que envía la app nunca incluyen tus datos de salud ni los nombres de tus entrenamientos. Puedes desactivar ese envío.',
		link: 'Lee la política de privacidad'
	},

	faq: {
		title: 'Preguntas frecuentes.',
		groups: [
			{
				title: 'Antes de descargarla',
				items: [
					{ q: '¿Cuánto cuesta eassy?', a: 'Descargar y usar eassy es gratis.' },
					{
						q: '¿Necesito un Apple Watch?',
						a: 'No. eassy funciona por completo en el iPhone. El Apple Watch añade el registro desde la muñeca y mantiene tu sesión sincronizada.'
					},
					{ q: '¿Tengo que crear una cuenta?', a: 'No. No hace falta registrarse.' }
				]
			},
			{
				title: 'Tu primera semana',
				items: [
					{
						q: '¿Qué es la preparación para entrenar?',
						a: 'Una puntuación diaria que combina tu carga de entrenamiento reciente, el sueño, la VFC y la frecuencia cardíaca en reposo para mostrarte lo preparado que estás para entrenar.'
					},
					{
						q: '¿Qué es el equilibrio de entrenamiento?',
						a: 'Compara tu carga de entrenamiento reciente con la carga a la que se ha adaptado tu cuerpo, para que veas cuándo estás en un rango productivo y cuándo te estás pasando.'
					},
					{
						q: '¿eassy me sube los pesos automáticamente?',
						a: 'Smart Progression puede sugerirte pequeños aumentos de peso o repeticiones según tus entrenamientos anteriores. La decisión siempre es tuya.'
					},
					{
						q: '¿Puedo usar mis propias rutinas?',
						a: 'Sí. Crea tus propias plantillas con los ejercicios, series y repeticiones que quieras, añade superseries y úsalas cada vez que entrenes.'
					}
				]
			},
			{
				title: 'Tus datos',
				items: [
					{
						q: '¿eassy funciona con Apple Health?',
						a: 'Sí. eassy puede importar entrenamientos y usar los datos de salud que permitas para funciones como la preparación, las gráficas de frecuencia cardíaca y el equilibrio de entrenamiento.'
					},
					{
						q: '¿Dónde se guardan mis datos?',
						a: 'Tus datos de entrenamiento y de salud se quedan en tu dispositivo. eassy no necesita almacenamiento en la nube ni una cuenta para funcionar.'
					}
				]
			}
		],
		more: '¿Algo más? <a href="{support}">Visita la página de soporte</a>.'
	},

	cta: {
		/** The giant link to the App Store: at rest, then on hover. */
		big: ['Prueba eassy', 'Es gratis'],
		title: ['Menos app.', 'Más entreno.'],
		lead: 'Gratis en el App Store para iPhone y Apple Watch.',
		meta: 'Sin cuenta. Tus datos se quedan en tu iPhone.'
	}
};
