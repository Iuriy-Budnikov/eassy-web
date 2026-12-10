/**
 * The Feature landings' copy in Spanish, translated from en-features.ts
 * (docs/translation.md). Part of `es`, as `features`.
 */
export default {
	/** The tiles linking the Feature landings to each other. */
	more: 'Más de eassy.',
	open: 'Más información',
	watchSummary: 'Registra cada serie, el descanso y la frecuencia cardíaca desde la muñeca.',

	readiness: {
		meta: {
			title: 'Preparación para entrenar: tu recuperación diaria según la VFC y el sueño — eassy',
			description:
				'La preparación para entrenar convierte tu sueño, tu VFC, tu frecuencia cardíaca en reposo y tu carga de entrenamiento reciente en una puntuación diaria, medida frente a tu propia base de 28 días. Gratis en iPhone y Apple Watch.',
			ldDescription:
				'Una app de entrenamiento de fuerza para iPhone y Apple Watch con preparación para entrenar, una puntuación diaria de recuperación a partir del sueño, la VFC, la frecuencia cardíaca en reposo y la carga de entrenamiento.'
		},
		name: 'Preparación para entrenar',
		link: 'Más sobre la preparación para entrenar',
		summary: 'Una puntuación diaria a partir del sueño, la VFC, la frecuencia cardíaca en reposo y la carga de entrenamiento.',
		eyebrow: 'Preparación para entrenar',
		title: 'Mira cuánto te has recuperado antes de la primera serie.',
		lead: 'Cada mañana, eassy lee tu sueño, tu VFC y tu frecuencia cardíaca en reposo en Apple Health, valora lo que te han exigido tus últimos entrenamientos y <strong>lo convierte todo en una puntuación del 0 al 100 %</strong>.',
		points: [
			{
				title: 'Cuatro señales, una puntuación.',
				body: 'El sueño, la variabilidad de la frecuencia cardíaca, la frecuencia cardíaca en reposo y la carga de entrenamiento se puntúan por separado y luego se combinan en la cifra que ves.'
			},
			{
				title: 'Comparada contigo.',
				body: 'Cada señal se compara con tus propios últimos 28 días, no con una media de la población. Un día normal para ti sale como normal.'
			},
			{
				title: 'Un solo problema real cuenta.',
				body: 'Una noche corta o una semana mucho más dura bajan la puntuación aunque todo lo demás parezca ir bien. No se diluye en la media.'
			},
			{
				title: 'Cambia el plan.',
				body: 'En un día de preparación Moderada, Smart Progression sugiere solo el aumento más pequeño. En uno de preparación Baja o Deficiente, mantiene tus objetivos.'
			},
			{
				title: 'Sin cifras inventadas.',
				body: 'Hasta que haya historial suficiente para comparar, eassy te indica que está creando tu base en lugar de mostrar una puntuación.'
			}
		],
		table: {
			title: 'Cinco niveles.',
			intro: 'El nivel marca el tono del día. Es una guía, no una regla: puedes empezar cualquier entrenamiento.',
			columns: ['Nivel', 'Puntuación', 'Qué significa'],
			rows: [
				['Óptima', 'más del 95 %', 'Tu recuperación es excepcional. Un buen día para una sesión exigente o una nueva marca personal.'],
				['Alta', '75 % a 94 %', 'Estás bien recuperado y listo para la sesión prevista, incluido el trabajo de intensidad moderada o alta.'],
				['Moderada', '50 % a 74 %', 'Puedes entrenar, pero no te salgas de tu carga habitual y prioriza el trabajo controlado y de calidad.'],
				['Baja', '25 % a 49 %', 'La recuperación va rezagada. Hoy, algo suave: movilidad, aeróbico fácil, técnica o recuperación activa.'],
				['Deficiente', 'menos del 25 %', 'La fatiga es alta. Hoy es mejor descansar o moverte muy suave.']
			]
		},
		note: 'La preparación para entrenar es una orientación, no un diagnóstico. Necesita acceso a Apple Health y funciona mejor con el Apple Watch. Tus datos de sueño, VFC y frecuencia cardíaca nunca salen de tu iPhone.',
		faq: [
			{
				q: '¿Qué es una buena puntuación de preparación para entrenar?',
				a: 'Alta y Óptima, a partir del 75 %, significan que estás bien recuperado. Moderada es un día de entrenamiento normal. Baja y Deficiente, por debajo del 50 %, son días para ir suave.'
			},
			{
				q: '¿Necesito un Apple Watch?',
				a: 'Funciona mejor con uno. La VFC y la frecuencia cardíaca en reposo vienen de Apple Health, y es el Apple Watch el que las registra durante la noche. Sin ellas, eassy sigue registrando y planificando tus entrenamientos.'
			},
			{
				q: '¿Cuándo tendré mi primera puntuación?',
				a: 'En cuanto eassy tenga suficiente historial tuyo para comparar. Hasta entonces, te indica que está creando tu base. Cuantas más noches y entrenamientos tenga ya Apple Health, antes llegará.'
			},
			{
				q: '¿Se comparten mis datos de salud?',
				a: 'No. El sueño, la VFC y la frecuencia cardíaca se leen en tu iPhone y nunca salen de él. No hay cuenta ni copia en ningún servidor.'
			},
			{
				q: '¿En qué se diferencia del equilibrio de entrenamiento?',
				a: 'La preparación para entrenar habla de hoy: lo recuperado que estás. El equilibrio de entrenamiento habla de la tendencia: cómo se compara tu última semana de entrenamiento con las seis anteriores.'
			}
		]
	},

	progression: {
		meta: {
			title: 'App de sobrecarga progresiva: Smart Progression — eassy',
			description:
				'Smart Progression te sugiere pequeños aumentos de peso o repeticiones cuando te los has ganado, a partir de lo que has levantado de verdad. Cinco niveles, y mantiene la carga tras un parón o en un día de preparación baja. Gratis en iPhone y Apple Watch.',
			ldDescription:
				'Una app de entrenamiento de fuerza para iPhone y Apple Watch con Smart Progression, que aplica la sobrecarga progresiva fijando tus próximos pesos y repeticiones a partir de los entrenamientos que registras.'
		},
		name: 'Smart Progression',
		link: 'Más sobre Smart Progression',
		summary: 'Tu próximo peso o repetición, según lo que has levantado de verdad.',
		eyebrow: 'Smart Progression',
		title: 'La sobrecarga progresiva, ya calculada.',
		lead: 'Ganar fuerza consiste en hacer un poco más con el tiempo. <strong>Smart Progression fija tus próximos pesos y repeticiones a partir de lo que has levantado de verdad</strong>, para que cada entrenamiento empiece con un objetivo que te has ganado.',
		points: [
			{
				title: 'Primero aprende.',
				body: 'Durante tus cinco primeros entrenamientos registrados en eassy, solo observa. Los entrenamientos importados de Apple Health no cuentan para esos cinco.'
			},
			{
				title: 'Listo al empezar.',
				body: 'Empieza un entrenamiento desde una plantilla y la primera serie ya muestra el nuevo objetivo. Una pequeña etiqueta ▲ marca lo que ha cambiado y, con un toque, te explica por qué.'
			},
			{
				title: 'Cada ejercicio, a su ritmo.',
				body: 'Los multiarticulares pesados avanzan más despacio y exigen haber alcanzado el objetivo. Los de aislamiento dan un paso más suave, los multiarticulares con mancuernas suman repeticiones antes que peso, y la movilidad no progresa.'
			},
			{
				title: 'Sabe cuándo frenar.',
				body: 'Tras un parón de varias semanas, mantiene tu último objetivo en lugar de dar por hecho que te has hecho más fuerte. En un día de preparación Moderada da el paso más pequeño; en uno de preparación Baja o Deficiente, mantiene la carga.'
			},
			{
				title: 'Tú siempre decides.',
				body: 'Puedes cambiar cualquier sugerencia en la propia serie antes de levantar.'
			}
		],
		table: {
			title: 'Cinco niveles.',
			intro: 'Elige cuánto apretar en Perfil de entrenamiento. Estándar es el nivel por defecto.',
			columns: ['Nivel', 'Cada 2 semanas', 'Ideal para'],
			rows: [
				['Ninguno', '0 %', 'Sin progresión automática. El peso y las repeticiones se quedan donde los pones, para trabajar la técnica o en una fase de mantenimiento.'],
				['Bajo', '+2 %', 'Progresión suave y gradual. Una opción segura para principiantes o para volver tras un parón.'],
				['Estándar', '+5 %', 'Progresión equilibrada para la mayoría de objetivos, de fuerza a músculo o forma física general, sin pasarte.'],
				['Alto', '+8 %', 'Progresión más rápida y exigente para levantadores con experiencia que quieren avanzar antes.'],
				['Extreme', '+10 %', 'Progresión agresiva para levantadores con experiencia, con objetivos avanzados y capaces de asumir una exigencia alta.']
			]
		},
		note: '',
		faq: [
			{
				q: '¿Qué es la sobrecarga progresiva?',
				a: 'Pedir a tus músculos un poco más con el tiempo, añadiendo peso, repeticiones o series, para que sigan adaptándose. Smart Progression lleva las cuentas: mira lo que levantaste la última vez y fija el siguiente paso.'
			},
			{
				q: '¿Cuánto añade?',
				a: 'En Estándar, alrededor de un 5 % cada dos semanas de media. Los multiarticulares pesados avanzan más despacio que los ejercicios de aislamiento, y los de mancuernas suman repeticiones antes que peso.'
			},
			{
				q: '¿Por qué no me ha subido el peso?',
				a: 'Smart Progression solo sube cuando alcanzaste el objetivo la última vez. También mantiene la carga tras un parón de varias semanas, en un día de preparación baja y durante tus cinco primeros entrenamientos, mientras aprende.'
			},
			{
				q: '¿Se puede desactivar?',
				a: 'Sí. Pon Smart Progression en Ninguno en Perfil de entrenamiento y el peso y las repeticiones se quedarán exactamente donde los pongas.'
			},
			{
				q: '¿Es gratis?',
				a: 'Sí. Todos los niveles son gratis, para todo el mundo.'
			}
		]
	},

	balance: {
		meta: {
			title: 'Equilibrio de entrenamiento: el ratio agudo:crónico de tu carga de entrenamiento — eassy',
			description:
				'El equilibrio de entrenamiento compara tu carga de los últimos 7 días con la de los últimos 42, el ratio agudo:crónico, y te muestra si estás en Óptimo, en Desentrenamiento o con un riesgo más alto. Gratis en iPhone y Apple Watch.',
			ldDescription:
				'Una app de entrenamiento de fuerza para iPhone y Apple Watch con equilibrio de entrenamiento, que sigue el ratio agudo:crónico de tu carga de entrenamiento.'
		},
		name: 'Equilibrio de entrenamiento',
		link: 'Más sobre el equilibrio de entrenamiento',
		summary: 'Tu última semana de entrenamiento frente a las seis anteriores.',
		eyebrow: 'Equilibrio de entrenamiento',
		title: 'Sube la carga al ritmo que tu cuerpo aguanta.',
		lead: 'El equilibrio de entrenamiento compara tu carga de la última semana con la carga a la que se ha adaptado tu cuerpo en las seis anteriores. <strong>El ratio te muestra si estás progresando, manteniéndote o pasándote</strong>.',
		points: [
			{
				title: 'Aguda frente a crónica.',
				body: 'Tu carga aguda es una media de 7 días y la crónica, una de 42, en las que los días recientes pesan más. El equilibrio de entrenamiento es la primera dividida entre la segunda.'
			},
			{
				title: 'Esfuerzo, para las pesas.',
				body: 'La carga de un entrenamiento de fuerza son sus minutos multiplicados por el esfuerzo que valoras al terminar. La frecuencia cardíaca apenas sube mientras levantas, así que haría parecer fácil una sesión dura.'
			},
			{
				title: 'Frecuencia cardíaca, para el cardio.',
				body: 'Las carreras, las salidas en bici y el resto del cardio se puntúan por los minutos que pasas en cada una de tus zonas de frecuencia cardíaca, leídos de Apple Health.'
			},
			{
				title: 'La tendencia, no el día.',
				body: 'Un valor alto puede ser un bloque duro a propósito; varios seguidos merecen atención. La gráfica abarca 7 días, 4 semanas o 6 meses.'
			},
			{
				title: 'Honesto desde el primer día.',
				body: 'Mientras se completa la base de 42 días, eassy muestra el valor pero lo marca como en desarrollo, y muestra Sin datos en lugar de un 0,00 inventado.'
			}
		],
		table: {
			title: 'Cuatro zonas.',
			intro: 'Ratio TL = ATL / CTL: la carga de entrenamiento aguda dividida entre la crónica. Donde cae el ratio marca la zona.',
			columns: ['Zona', 'Ratio', 'Qué significa'],
			rows: [
				['Riesgo alto', 'más de 1,50', 'Tu carga reciente está muy por encima de tu base. Puede ser un bloque duro a propósito, pero mantenerla sin recuperar aumenta el riesgo de sobrecarga.'],
				['Riesgo medio', '1,30 a 1,50', 'Estás entrenando por encima de tu rango habitual. Una sobrecarga breve puede ayudar; vigila la recuperación y no te quedes aquí días y días.'],
				['Óptimo', '0,80 a 1,30', 'El punto óptimo: un buen equilibrio entre estrés y recuperación que favorece el progreso.'],
				['Desentrenamiento', 'menos de 0,80', 'Tu carga reciente está por debajo de tu base. Está bien mientras te recuperas, pero una temporada larga aquí te hace perder forma poco a poco.']
			]
		},
		note: 'El equilibrio de entrenamiento describe tu carga de trabajo; no predice lesiones. Necesita acceso a Apple Health para leer tus entrenamientos y tu frecuencia cardíaca, que nunca salen de tu iPhone.',
		faq: [
			{
				q: '¿Qué es el ratio agudo:crónico de carga?',
				a: 'Tu carga de entrenamiento reciente dividida entre tu carga a más largo plazo. En eassy, la carga aguda es una media de 7 días y la crónica, una de 42. Entre 0,80 y 1,30 entrenas a un ritmo al que tu cuerpo está acostumbrado.'
			},
			{
				q: '¿Qué es un buen equilibrio de entrenamiento?',
				a: 'Entre 0,80 y 1,30, la zona Óptimo. Por encima de 1,30 estás subiendo la carga más rápido de lo habitual; por debajo de 0,80 haces menos de aquello a lo que se ha adaptado tu cuerpo.'
			},
			{
				q: '¿Cómo se calcula la carga en las pesas?',
				a: 'Los minutos del entrenamiento multiplicados por el esfuerzo de la sesión que valoras al terminar. Un entrenamiento sin valoración de esfuerzo también cuenta, con un valor intermedio en su lugar.'
			},
			{
				q: '¿Cuánto tarda en ser fiable?',
				a: 'La media crónica abarca 42 días, así que la imagen se asienta en unas seis semanas. Hasta entonces, eassy marca la base como en desarrollo.'
			},
			{
				q: '¿En qué se diferencia de la preparación para entrenar?',
				a: 'El equilibrio de entrenamiento habla de tu carga a lo largo de semanas. La preparación para entrenar habla de hoy: lo recuperado que estás según tu sueño, tu VFC, tu frecuencia cardíaca en reposo y esa misma carga.'
			}
		]
	}
};
