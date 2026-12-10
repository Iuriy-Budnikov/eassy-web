import type { Messages } from './en';
import home from './parts/es-home';

/** The site's copy in Spanish (Spain), translated from en.ts (docs/translation.md). */
const es: Messages = {
	home,
	common: {
		download: 'Descargar',
		home: 'Inicio',
		footer: {
			label: 'Pie de página',
			tools: 'Herramientas',
			privacy: 'Privacidad',
			terms: 'Términos',
			support: 'Soporte',
			cookies: 'Cookies'
		},
		switcher: {
			label: 'Idioma',
			current: 'Español'
		},
		cookie: {
			text: 'Usamos cookies de analítica para saber cómo se usa el sitio. No se recoge nada hasta que las aceptas. Consulta nuestra <a href="{privacy}">Política de privacidad</a>.',
			decline: 'Rechazar',
			accept: 'Aceptar'
		},
		badge: { kicker: 'Descárgalo en el', wordmark: 'App Store' },
		breadcrumb: 'Ruta de navegación',
		close: {
			title: 'Registra cada serie desde la muñeca.',
			lead: 'eassy es una app gratuita de entrenamiento de fuerza para iPhone y Apple Watch.',
			meta: 'Sin cuenta. Tus datos se quedan en tu iPhone.'
		},
		units: 'Unidades',
		questions: 'Preguntas frecuentes.'
	},

	tools: {
		crumb: 'Herramientas',
		title: 'Calculadoras de entrenamiento de fuerza gratis — eassy',
		description:
			'Calculadoras gratis para el gimnasio: calcula tu RM, planifica tus pesos de entrenamiento y mira qué discos cargar. Sin registro.',
		heading: 'Herramientas para el gimnasio.',
		intro: 'Calculadoras gratuitas para planificar tus entrenamientos. Sin registro y sin instalar nada.',
		byLift: '{tool} por ejercicio',
		oneRepMax: {
			name: 'Calculadora RM',
			summary: 'Estima tu 1RM a partir de cualquier serie de 1 a 12 repeticiones.'
		},
		plates: {
			name: 'Calculadora de discos',
			summary: 'Mira qué discos cargar a cada lado de la barra, en kg o lb.'
		},
		warmUp: {
			name: 'Calculadora de calentamiento',
			summary:
				'Series de calentamiento para cualquier peso de trabajo, redondeadas a los discos que puedes cargar.'
		},
		rpe: {
			name: 'Tabla RPE',
			summary:
				'El porcentaje de tu 1RM para 1 a 12 repeticiones a RPE 6–10, o directamente los pesos.'
		}
	},

	oneRepMax: {
		title: 'Calculadora RM (1RM) gratis, en kg y lb — eassy',
		description:
			'Calcula tu RM (repetición máxima) con cualquier serie de 1 a 12 repeticiones. Con la fórmula de Epley, comparada con Brzycki y Lombardi. En kg y lb.',
		ldDescription:
			'Estima tu repetición máxima (1RM) a partir del peso y las repeticiones de cualquier serie, con las fórmulas de Epley, Brzycki y Lombardi.',
		name: 'Calculadora RM',
		claim: ['Conoce tu máximo.', 'Sin jugártela.'],
		lead: 'Introduce una serie dura y sabrás <strong>lo máximo que podrías levantar en una sola repetición</strong>, sin nadie que te asista y sin hacer el test.',
		percent: {
			title: ['Todos los porcentajes.', 'En una tabla.'],
			intro:
				'La mayoría de los programas pautan el peso como porcentaje de tu 1RM. Aquí tienes el peso de cada porcentaje a partir del tuyo, redondeado a lo que puedes cargar en la barra.'
		},
		formulas: {
			title: 'Una serie. Tres fórmulas.',
			intro:
				'Cada fórmula convierte una serie en una estimación de forma algo distinta. Con una sola repetición, el resultado es el propio peso; a partir de ahí, la diferencia entre ellas crece con cada repetición.',
			used: 'La que usamos arriba',
			compare: 'Para comparar',
			epley: {
				expression: 'peso × (1 + reps ÷ 30)',
				note: 'La más extendida, y la que usa eassy en la app.'
			},
			brzycki: {
				expression: 'peso × 36 ÷ (37 − reps)',
				note: 'Da valores más bajos que Epley por debajo de 10 repeticiones y coincide con ella en 10.'
			},
			lombardi: {
				expression: 'peso × reps^0,10',
				note: 'Una curva potencial que sube rápido en las primeras repeticiones y luego se aplana.'
			}
		},
		questions: [
			{
				q: '¿Qué precisión tiene un 1RM estimado?',
				a: 'Con una serie dura de 2 a 6 repeticiones, la estimación suele quedarse a pocos puntos porcentuales de lo que de verdad podrías levantar. Pierde fiabilidad a medida que suben las repeticiones, y da por hecho que la serie se acercó al fallo: si te quedaban muchas repeticiones en la recámara, saldrá baja.'
			},
			{
				q: '¿Por qué solo hasta {max} repeticiones?',
				a: 'Las fórmulas están ajustadas a series pesadas de pocas repeticiones. A partir de unas 10 o 12, cuenta más la resistencia muscular que la fuerza y las fórmulas se separan rápido, así que esta calculadora se queda en {max}.'
			},
			{
				q: '¿Qué fórmula uso?',
				a: 'Elige una y no la cambies: una estimación constante refleja mejor tu progreso que ir alternando. Epley es la más habitual y la que usa eassy en la app.'
			},
			{
				q: '¿Cómo uso mi 1RM para elegir los pesos de entrenamiento?',
				a: 'La mayoría de los programas pautan el peso como porcentaje de tu 1RM: en torno al 85 % para series de 5, al 75 % para series de 8 y al 65 % para series de 12. La tabla de arriba calcula cada peso a partir de tu máximo.'
			},
			{
				q: '¿Y si hago el test de mi 1RM real?',
				a: 'Puedes, con alguien que te asista y un buen calentamiento, pero cuesta más recuperarse y el riesgo de lesión es mayor. A la mayoría le basta con volver a estimarlo con una serie dura cada pocas semanas.'
			}
		],
		app: {
			title: ['Tu máximo, siempre al día.', 'Con cada serie que registras.'],
			text: '<strong>eassy calcula un máximo estimado para cada ejercicio</strong> a partir de tu mejor serie registrada, con la misma fórmula de Epley, en iPhone y Apple Watch. Después, Smart Progression te sugiere el siguiente peso que probar.'
		},
		calc: {
			yourSet: 'Tu serie',
			weight: 'Peso',
			less: 'Menos peso',
			more: 'Más peso',
			reps: 'Repeticiones',
			estimated: '1RM estimado',
			from: 'A partir de {weight} × {reps}, con la fórmula de Epley.',
			enter: 'Introduce el peso que has levantado.'
		},
		repsWord: { one: 'repetición', other: 'repeticiones' },
		table: {
			caption: 'Pesos de entrenamiento por porcentaje de tu 1RM',
			percent: '% del 1RM',
			weight: 'Peso',
			reps: 'Repeticiones aprox.'
		},
		toPlates:
			'Carga cualquiera de estos pesos con la <a href="{href}">calculadora de discos</a>: te dice qué discos poner a cada lado de la barra.',
		toWarmUp:
			'Las series de aproximación hasta tu peso de trabajo te las da la <a href="{href}">calculadora de calentamiento</a>.',
		toRpe:
			'¿Entrenas por RPE? La <a href="{href}">tabla RPE</a> convierte tu 1RM en un peso para cualquier número de repeticiones y RPE.',
		byLift: 'Por ejercicio',
		allLifts: 'Todos los ejercicios',
		variant: {
			more: 'Cómo se calcula la estimación y cómo cambia de una fórmula a otra lo tienes en la <a href="{href}">calculadora RM</a>.'
		}
	},

	lifts: {
		bench: {
			name: 'Press de banca',
			short: 'Press banca',
			title: 'Calculadora RM press de banca, gratis en kg y lb — eassy',
			description:
				'Calcula tu RM en press de banca a partir de cualquier serie de 1 a 12 repeticiones y consulta tus pesos de entrenamiento del 50 al 100 %. En kg y lb.',
			calculator: 'Calculadora RM press de banca',
			claim: ['Tu máximo en banca.', 'Sin nadie que te asista.'],
			lead: 'Introduce una serie dura de press de banca y tendrás tu 1RM estimado y el peso de cada porcentaje con el que entrenas.',
			percent: {
				title: ['Tus pesos en press de banca.', 'Para cada porcentaje.'],
				intro:
					'La mayoría de los programas pautan el peso como porcentaje de tu 1RM. Aquí tienes el peso de cada porcentaje a partir de tu máximo en press de banca, redondeado a lo que puedes cargar en la barra.'
			},
			testing: {
				title: 'Cómo probar tu máximo real en banca.',
				intro: 'Si de verdad quieres ir a por el máximo, prepáralo para que fallar una repetición no tenga consecuencias.',
				steps: [
					'Haz el press con alguien que te asista, o con los topes de seguridad justo por debajo de tu pecho en el punto más bajo.',
					'Calienta en cuatro o cinco series, bajando las repeticiones a medida que sube el peso: en torno al 50, 70, 80 y 90 % del máximo que esperas.',
					'Toca el pecho en cada repetición y empuja sin rebotar. Una repetición con rebote da un valor inflado.',
					'Descansa de 3 a 5 minutos entre intentos pesados, y da la sesión por terminada en cuanto una repetición empiece a atascarse.'
				]
			},
			questions: [
				{
					q: '¿Es bueno mi 1RM en press de banca?',
					a: 'Depende de tu peso corporal, tu sexo y el tiempo que llevas entrenando, así que no hay una cifra que lo diga. Mejor compara tu máximo en banca con el que tenías hace unos meses: si sube de forma constante, tu entrenamiento funciona.'
				},
				{
					q: '¿Qué porcentaje de mi 1RM uso para un 5×5 de banca?',
					a: 'En torno al 75-80 % para la mayoría; la tabla de arriba te da el peso. Si la última serie se te atasca, quita un 5 % la próxima vez.'
				},
				{
					q: '¿Las repeticiones con pausa cambian la estimación?',
					a: 'Un poco: con pausa salen más bajas que tocando y subiendo. Estima con repeticiones como las que haces al entrenar, y hazlas siempre igual.'
				},
				{
					q: '¿Cada cuánto vuelvo a estimar mi máximo en banca?',
					a: 'Cada cuatro a seis semanas, o al final de un bloque de entrenamiento. Usa una serie dura de 3 a 5 repeticiones con buena técnica, no una en la que la técnica se haya roto.'
				}
			]
		},
		squat: {
			name: 'Sentadilla',
			short: 'Sentadilla',
			title: 'Calculadora RM sentadilla, gratis en kg y lb — eassy',
			description:
				'Calcula tu RM en sentadilla a partir de cualquier serie de 1 a 12 repeticiones y consulta tus pesos de entrenamiento del 50 al 100 %. En kg y lb.',
			calculator: 'Calculadora RM sentadilla',
			claim: ['Tu máximo en sentadilla.', 'Sin pelearte con la barra.'],
			lead: 'Introduce una serie dura de sentadillas y tendrás tu 1RM estimado y el peso de cada porcentaje con el que entrenas.',
			percent: {
				title: ['Tus pesos en sentadilla.', 'Para cada porcentaje.'],
				intro:
					'La mayoría de los programas pautan el peso como porcentaje de tu 1RM. Aquí tienes el peso de cada porcentaje a partir de tu máximo en sentadilla, redondeado a lo que puedes cargar en la barra.'
			},
			testing: {
				title: 'Cómo probar tu máximo real en sentadilla.',
				intro: 'Si de verdad quieres ir a por el máximo, prepáralo para que fallar una repetición no tenga consecuencias.',
				steps: [
					'Haz la sentadilla dentro de un rack, con los topes de seguridad justo por debajo de tu punto más bajo.',
					'Calienta en cuatro o cinco series, bajando las repeticiones a medida que sube el peso: en torno al 50, 70, 80 y 90 % del máximo que esperas.',
					'Baja a la misma profundidad en cada repetición, también en el calentamiento. Una repetición que se queda corta no es un máximo.',
					'Descansa de 3 a 5 minutos entre intentos pesados, y da la sesión por terminada en cuanto una repetición empiece a atascarse.'
				]
			},
			questions: [
				{
					q: '¿Es bueno mi 1RM en sentadilla?',
					a: 'Depende de tu peso corporal, tu sexo y el tiempo que llevas entrenando, así que no hay una cifra que lo diga. Mejor compara tu máximo en sentadilla con el que tenías hace unos meses: si sube de forma constante, tu entrenamiento funciona.'
				},
				{
					q: '¿La profundidad cambia mi estimación?',
					a: 'Sí. En media sentadilla se mueve más peso que en una completa, así que estima con series a la profundidad a la que sueles entrenar o la cifra no cuadrará con tus pesos de entrenamiento.'
				},
				{
					q: '¿Barra alta o barra baja?',
					a: 'La mayoría levanta un poco más con barra baja. Si entrenas las dos, lleva una estimación para cada una.'
				},
				{
					q: '¿Cada cuánto vuelvo a estimar mi máximo en sentadilla?',
					a: 'Cada cuatro a seis semanas, o al final de un bloque de entrenamiento. Usa una serie dura de 3 a 5 repeticiones con la profundidad completa.'
				}
			]
		},
		deadlift: {
			name: 'Peso muerto',
			short: 'Peso muerto',
			title: 'Calculadora RM peso muerto, gratis en kg y lb — eassy',
			description:
				'Calcula tu RM en peso muerto a partir de cualquier serie de 1 a 12 repeticiones y consulta tus pesos de entrenamiento del 50 al 100 %. En kg y lb.',
			calculator: 'Calculadora RM peso muerto',
			claim: ['Tu máximo en peso muerto.', 'Sin cargar al máximo.'],
			lead: 'Introduce una serie dura de peso muerto y tendrás tu 1RM estimado y el peso de cada porcentaje con el que entrenas.',
			percent: {
				title: ['Tus pesos en peso muerto.', 'Para cada porcentaje.'],
				intro:
					'La mayoría de los programas pautan el peso como porcentaje de tu 1RM. Aquí tienes el peso de cada porcentaje a partir de tu máximo en peso muerto, redondeado a lo que puedes cargar en la barra.'
			},
			testing: {
				title: 'Cómo probar tu máximo real en peso muerto.',
				intro: 'Si de verdad quieres ir a por el máximo, que cada repetición sea limpia y repetible.',
				steps: [
					'Tira desde el suelo con discos de tamaño estándar, para que la barra parta de su altura normal.',
					'Calienta en cuatro o cinco series, bajando las repeticiones a medida que sube el peso: en torno al 50, 70, 80 y 90 % del máximo que esperas.',
					'Recolócate abajo en cada repetición. Las repeticiones encadenadas rebotan en el suelo y dan un valor inflado.',
					'Corta el intento en cuanto se te redondee la espalda. Un máximo con la técnica rota no sirve para entrenar.'
				]
			},
			questions: [
				{
					q: '¿Es bueno mi 1RM en peso muerto?',
					a: 'Depende de tu peso corporal, tu sexo y el tiempo que llevas entrenando, así que no hay una cifra que lo diga. Mejor compara tu máximo en peso muerto con el que tenías hace unos meses: si sube de forma constante, tu entrenamiento funciona.'
				},
				{
					q: '¿Con cuántas repeticiones hago la estimación?',
					a: 'Con entre tres y cinco. En el peso muerto, el agarre y la zona lumbar se cansan pronto, así que una serie de 10 suele dar menos de lo que tienes de verdad.'
				},
				{
					q: '¿Las correas cambian mi máximo?',
					a: 'Pueden: con correas el agarre deja de limitar, así que un máximo con correas suele salir más alto. Haz la estimación en las mismas condiciones en las que harías el test.'
				},
				{
					q: '¿Sumo o convencional?',
					a: 'La mayoría es más fuerte en uno que en otro. Si entrenas los dos, lleva una estimación para cada uno.'
				}
			]
		}
	},

	plates: {
		title: 'Calculadora de discos y peso de la barra olímpica — eassy',
		description:
			'Mira qué discos cargar a cada lado para tu peso objetivo, con el peso de la barra olímpica, la femenina, la EZ o la tuya. En kg y lb.',
		ldDescription:
			'Calcula qué discos cargar a cada lado de la barra para cualquier peso objetivo, en kg o lb, según tu barra y los discos que tengas.',
		eyebrow: 'Calculadora de discos',
		claim: ['Cualquier peso.', 'Bien cargado.'],
		lead: 'Introduce el peso que quieres en la barra. Verás los <strong>discos que van a cada lado</strong>, según tu barra y los discos de tu gimnasio.',
		toOneRepMax:
			'¿Sabes tu máximo? La <a href="{href}">calculadora RM</a> te da el peso para cada porcentaje.',
		toWarmUp:
			'¿Vas a por una serie pesada? La <a href="{href}">calculadora de calentamiento</a> te marca las series de aproximación.',
		loading: {
			title: ['Carga bien la barra.', 'Todas las veces.'],
			intro:
				'Unos pocos hábitos mantienen la barra nivelada, los discos en su sitio y en la barra justo el peso que querías levantar.',
			steps: [
				{
					title: 'Primero los más pesados.',
					text: 'Mete los discos grandes contra el tope interior y luego los pequeños por fuera. La calculadora te los da en ese orden.'
				},
				{
					title: 'Igual en los dos lados.',
					text: 'Carga un lado y repítelo en el otro antes de levantar. Una barra descompensada se inclina y gira, aunque sea por un disco pequeño.'
				},
				{
					title: 'Cierres en cada serie.',
					text: 'Fija los discos con cierres para que no se desplacen por la barra. Los cierres de muelle apenas pesan; los de competición pesan 2,5 kg cada uno.'
				}
			]
		},
		questions: [
			{
				q: '¿El peso objetivo incluye la barra?',
				a: 'Sí. Introduce el total que quieres levantar, con la barra incluida, y la calculadora resta la barra antes de calcular los discos de cada lado.'
			},
			{
				q: '¿Cuánto pesa una barra olímpica?',
				a: 'Una barra olímpica estándar pesa 20 kg; en EE. UU. se vende como de 45 lb (en realidad son 44 lb). La barra olímpica femenina pesa 15 kg, o 35 lb. Si la tuya lleva marcado otro peso, elige «Personalizada» e introdúcelo.'
			},
			{
				q: '¿Cuánto pesa una barra EZ?',
				a: 'Depende del fabricante: entre unos 7 y 13 kg, o entre 15 y 30 lb. La calculadora da por hecho 10 kg o 25 lb; mira el peso marcado en la tuya y usa «Personalizada» si no coincide.'
			},
			{
				q: '¿Por qué no sale mi peso exacto?',
				a: 'Los discos van por parejas, así que el salto mínimo es el doble de tu disco más pequeño: 5 lb con discos de 2,5 lb y 2,5 kg con discos de 1,25 kg. Si el objetivo queda entre dos pesos, la calculadora carga el más cercano por debajo y te dice el siguiente.'
			},
			{
				q: '¿Puedo mezclar discos en kg y en lb?',
				a: 'Puedes, pero los totales dejan de ser redondos: un disco de 20 kg son 44,1 lb, y uno de 45 lb son 20,4 kg. La calculadora trabaja con una sola unidad cada vez, así que elige la que lleven marcada tus discos.'
			},
			{
				q: '¿Los cierres cuentan en el peso?',
				a: 'Los cierres de muelle pesan tan poco que puedes ignorarlos. Los de competición pesan 2,5 kg cada uno, así que, si los usas, suma 5 kg a la barra con «Personalizada».'
			}
		],
		app: {
			title: ['El siguiente peso.', 'Sugerido en cada serie.'],
			text: '<strong>Smart Progression te sugiere el siguiente peso que probar</strong> en cada ejercicio, a partir de las series que registras en el iPhone y el Apple Watch. Cárgalo, levántalo, regístralo.'
		},
		calc: {
			label: 'Calculadora de discos',
			yourBar: 'Tu barra',
			target: 'Peso objetivo',
			less: 'Menos peso',
			more: 'Más peso',
			bar: 'Barra',
			bars: { barbell: 'Olímpica', womens: 'Femenina', ez: 'EZ', custom: 'Personalizada' },
			barWeight: 'Peso de la barra',
			plates: 'Discos que tienes',
			plateLabel: 'Discos de {weight} {unit}',
			eachSide: 'A cada lado',
			noPlates: 'Sin discos',
			tooHeavy: 'Eso supera cualquier récord del mundo. Introduce hasta {max} {unit}.',
			empty: 'Introduce el peso que quieres en la barra.',
			barOnly: '{target} no supera el peso de la barra: {bar} sin discos.',
			exact: '<strong>{total}</strong>: la barra de {bar} y {side} a cada lado.',
			short: '<strong>Faltan {short} para {target}.</strong> {total} es lo más cercano que puedes cargar con estos discos.',
			next: 'El siguiente peso posible: {next}.'
		}
	},

	warmUp: {
		title: 'Calculadora de calentamiento y series de aproximación, en kg y lb — eassy',
		description:
			'Introduce tu peso de trabajo y obtén las series de calentamiento desde la barra vacía, redondeadas a tus discos y con los discos por lado. En kg y lb.',
		ldDescription:
			'Calcula las series de calentamiento para cualquier peso de trabajo, desde la barra vacía y redondeadas a tus discos, en kg o lb.',
		eyebrow: 'Calculadora de calentamiento',
		claim: ['Calienta bien.', 'Levanta pesado.'],
		lead: 'Introduce el peso de tus series de trabajo. Verás las <strong>series de aproximación para llegar a él</strong>, desde la barra vacía y siempre con pesos que puedes cargar con tus discos.',
		toOneRepMax:
			'¿Entrenas por porcentajes? La <a href="{href}">calculadora RM</a> te da el peso para cada uno.',
		why: {
			title: ['Calienta con el propio ejercicio.', 'No solo con cardio.'],
			intro:
				'Unas pocas series del propio ejercicio, cada vez más pesadas y más cortas, te llevan a la primera serie de trabajo a punto y sin fatiga.',
			steps: [
				{
					title: 'Empieza con la barra vacía.',
					text: 'Dos series fáciles solo con la barra te sirven para afinar la técnica y calentar las articulaciones en todo el recorrido.'
				},
				{
					title: 'Más peso, menos repeticiones.',
					text: 'En cada salto sube el peso y bajan las repeticiones: te vas haciendo a la carga sin gastar la energía que necesitarás después.'
				},
				{
					title: 'Descansa poco y a trabajar.',
					text: 'Entre series de calentamiento basta con un minuto más o menos. Antes de la primera serie de trabajo, descansa lo de siempre.'
				}
			]
		},
		questions: [
			{
				q: '¿Cuántas series de calentamiento debo hacer?',
				a: 'De tres a cinco para la mayoría. La calculadora empieza con dos series con la barra vacía y añade hasta tres más al 40, 60 y 80 % de tu peso de trabajo. Con un peso de trabajo ligero salen menos, porque algunas series coincidirían en el mismo peso.'
			},
			{
				q: '¿Las series de calentamiento cuentan como volumen?',
				a: 'Normalmente no. Son ligeras y cortas, así que no te cansan, y la mayoría cuenta solo sus series de trabajo.'
			},
			{
				q: '¿Por qué no son exactamente el 40, 60 y 80 %?',
				a: 'Cada peso se redondea al más cercano que puedes cargar con tu barra y tus discos. La calculadora usa los discos que marcaste en la calculadora de discos, así que si te falta uno, las series cambian.'
			},
			{
				q: '¿Hay que calentar antes de cada ejercicio?',
				a: 'Haz el calentamiento completo antes del primer ejercicio pesado de la sesión y antes de cualquier ejercicio que trabaje otros músculos. Si el ejercicio trabaja músculos que ya están calientes, suelen bastar una o dos series en torno al 60 y al 80 %.'
			},
			{
				q: '¿Y si mi peso de trabajo apenas supera el de la barra?',
				a: 'Entonces la barra es tu calentamiento. Haz una o dos series con ella y empieza.'
			}
		],
		app: {
			title: ['Registra tu calentamiento.', 'Solo cuentan las series de trabajo.'],
			text: '<strong>Marca una serie como calentamiento en eassy</strong>, en el iPhone o el Apple Watch, y no contará ni en tu volumen de entrenamiento ni en tu recuperación.'
		},
		calc: {
			label: 'Calculadora de calentamiento',
			yourLift: 'Tu ejercicio',
			working: 'Peso de trabajo',
			less: 'Menos peso',
			more: 'Más peso',
			platesNote: 'Los discos son los que marcaste en la <a href="{href}">calculadora de discos</a>.',
			ramp: 'Series de calentamiento',
			weight: 'Peso',
			reps: 'Repeticiones',
			eachSide: 'A cada lado',
			emptyBar: 'Barra vacía',
			workSets: 'Series de trabajo',
			barOnly: 'Sin discos',
			openPlates: 'Discos para {weight} en la calculadora de discos',
			empty: 'Introduce el peso de tus series de trabajo.',
			tooHeavy: 'Eso supera cualquier récord del mundo. Introduce hasta {max} {unit}.',
			atBar: '{working} no supera el peso de la barra. Haz una o dos series con la barra vacía y empieza.',
			short: '<strong>Faltan {short} para {working}.</strong> {total} es lo más cercano que puedes cargar con tus discos, así que las series llegan hasta ese peso.',
			howTo: 'Descansa un minuto más o menos entre series de calentamiento. Elige una serie para abrirla en la calculadora de discos.'
		}
	},

	rpe: {
		title: 'Tabla RPE y RIR: porcentaje del 1RM de 1 a 12 repeticiones — eassy',
		description:
			'Tabla RPE y RIR de 1 a 12 repeticiones: el porcentaje de tu 1RM según la fórmula de Epley. Introduce tu 1RM y obtén los pesos en kg o lb.',
		ldDescription:
			'Una tabla RPE y RIR que convierte repeticiones y reserva en porcentaje de tu 1RM y, con tu 1RM, en pesos, en kg o lb.',
		eyebrow: 'Tabla RPE',
		claim: ['Valora la serie.', 'Encuentra el peso.'],
		lead: 'Elige tus repeticiones y cuántas dejas en reserva. La tabla te da <strong>el porcentaje de tu 1RM que pide esa serie</strong> y, si introduces tu 1RM, el peso.',
		toOneRepMax:
			'¿No sabes tu 1RM? La <a href="{href}">calculadora RM</a> lo estima a partir de una serie dura y te trae de vuelta con él.',
		read: {
			title: ['Cuenta lo que queda.', 'No lo que sientes.'],
			intro:
				'Aquí el RPE se refiere a una sola serie y se cuenta por las repeticiones que te quedaban al dejar la barra. El RIR es el mismo número contado al revés.',
			steps: [
				{
					tag: 'RPE',
					title: 'La reserva, en una escala de 10.',
					text: 'RPE 10: no quedaba nada. 9: quedaba una repetición; 8: dos. Medio punto, como 8,5, quiere decir que quizá quedaba una.'
				},
				{
					tag: 'RIR',
					title: 'Repeticiones en reserva.',
					text: 'El RIR cuenta esas repeticiones tal cual: RPE 8 es RIR 2. Cada columna lleva los dos, así que cualquier programa se lee en la misma tabla.'
				},
				{
					tag: 'Cómo leerla',
					title: 'Fila y luego columna.',
					text: 'Busca tus repeticiones a la izquierda y el RPE de tu programa arriba. Donde se cruzan está el porcentaje de tu 1RM que tienes que cargar.'
				}
			]
		},
		source: {
			title: 'De dónde salen los números.',
			intro:
				'Cada casilla suma las repeticiones hechas y las que quedaban, y pasa el total por la fórmula de Epley, la misma de la calculadora RM.',
			expression: '% del 1RM = 1 ÷ (1 + (reps + RIR) ÷ 30)',
			caveat:
				'Una repetición al fallo es el 100 %. Epley es menos fino en las repeticiones sueltas, donde da unos puntos menos que otras tablas, y donde las repeticiones y el RIR suman más de 12. Toma esas casillas como punto de partida y deja que la barra tenga la última palabra.',
			refs: [
				'Epley B. <em>Poundage chart.</em> Boyd Epley Workout. Lincoln, NE: Body Enterprises; 1985.',
				'Helms ER, Cronin J, Storey A, Zourdos MC. <em>Application of the repetitions in reserve-based rating of perceived exertion scale for resistance training.</em> Strength and Conditioning Journal. 2016;38(4):42–49.'
			]
		},
		questions: [
			{
				q: '¿Qué es el RPE en el entrenamiento de fuerza?',
				a: 'Rate of Perceived Exertion, el esfuerzo percibido: lo dura que fue una serie, en una escala del 1 al 10. En fuerza se mide por repeticiones en reserva, así que RPE 10 es una serie al fallo y RPE 8 deja dos repeticiones en reserva.'
			},
			{
				q: '¿Qué diferencia hay entre RPE y RIR?',
				a: 'Miden lo mismo desde lados opuestos. El RIR cuenta las repeticiones que te quedaban; el RPE es 10 menos esa cifra. RPE 7 es RIR 3.'
			},
			{
				q: '¿A qué RPE debería entrenar?',
				a: 'La mayoría de las series de trabajo van entre RPE 7 y 9: lo bastante duras para ganar fuerza, con una o dos repeticiones en reserva para mantener la técnica y recuperarte para la siguiente sesión. Deja el RPE 10 para algún test de vez en cuando.'
			},
			{
				q: '¿Por qué otras tablas RPE dan números algo distintos?',
				a: 'Cada tabla sale de una fórmula o de unos datos diferentes. Esta usa Epley para coincidir con nuestra calculadora RM; otras, como la de Reactive Training Systems, dan unos puntos más en las repeticiones sueltas. La diferencia es menor que lo que varía tu fuerza de un día a otro.'
			},
			{
				q: '¿Cómo sé mi RPE durante una serie?',
				a: 'Al dejar la barra, pregúntate cuántas repeticiones limpias más podrías haber hecho. Al principio se suele subestimar lo que queda, así que conviene grabar alguna serie o llevar alguna al fallo de vez en cuando para afinar.'
			}
		],
		app: {
			title: ['Valora el entrenamiento.', 'eassy decide el siguiente peso.'],
			text: '<strong>Al terminar cada entrenamiento en eassy, valora lo duro que ha sido</strong> en la escala de esfuerzo de Apple, del 0 al 10. Es una sola nota para toda la sesión, no para cada serie, y Smart Progression la tiene en cuenta: tras un día al límite mantiene tu peso y tras uno fácil lo sube un poco.'
		},
		calc: {
			label: 'Tabla RPE',
			yourMax: 'Tu 1RM',
			less: 'Menos peso',
			more: 'Más peso',
			empty: 'Introduce tu 1RM para ver los pesos. Mientras tanto, la tabla muestra el porcentaje del 1RM.',
			filled: 'Pesos redondeados a {step} {unit}, un par de los discos más pequeños.',
			tooHeavy: 'Eso supera cualquier récord del mundo. Introduce hasta {max} {unit}.',
			legend: 'Repeticiones a la izquierda; RPE y RIR arriba.',
			caption: 'Porcentaje del 1RM por repeticiones y RPE',
			rpe: 'RPE',
			rir: 'RIR',
			openPlates: 'Discos para {weight} en la calculadora de discos',
			foot: 'La <a href="{href}">calculadora de discos</a> te dice qué discos poner para cualquiera de estos pesos.'
		}
	},

	appClose: {
		eyebrow: 'eassy',
		alt: 'eassy en el Apple Watch y el iPhone: Smart Progression sugiere añadir 5 lb al remo con barra porque la última vez se alcanzó el objetivo.'
	}
};

export default es;
