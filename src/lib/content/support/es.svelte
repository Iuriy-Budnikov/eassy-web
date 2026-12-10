<script module lang="ts">
	/** The page's head tags; the body below is the page itself. */
	export const meta = {
		title: "Soporte — eassy",
		description:
			"Ayuda con eassy: sincronización con Apple Health, Apple Watch, Actividades en directo, preparación para entrenar, equilibrio de entrenamiento, Smart Progression y dónde se guardan tus datos.",
		ogDescription:
			"Respuestas a las dudas más habituales sobre eassy y cómo contactarnos: Apple Health, Apple Watch, Actividades en directo, métricas de entrenamiento y tus datos."
	};
</script>

<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { href } from '$lib/i18n';
</script>

<h1>Soporte</h1>

<p>
	¿Algo no funciona o no hace lo que esperabas? Escribe a
	<a href="mailto:info@eassy.app">info@eassy.app</a> y lo leerá una persona. Solemos responder en un
	par de días laborables.
</p>

<p>
	Casi todas las consultas que recibimos giran en torno a unos pocos temas, así que puede que
	encuentres la respuesta aquí abajo.
</p>

<ul class="toc">
	<li><a href="#contacting-us">Contactar con nosotros</a></li>
	<li><a href="#apple-health">Apple Health no se sincroniza</a></li>
	<li><a href="#apple-watch">El Apple Watch no muestra el entrenamiento</a></li>
	<li><a href="#live-activity">La pantalla de bloqueo o la Dynamic Island no muestran el entrenamiento</a></li>
	<li><a href="#readiness">La preparación para entrenar indica «Creando tu base»</a></li>
	<li><a href="#training-balance">El equilibrio de entrenamiento indica «Sin datos»</a></li>
	<li><a href="#smart-progression">Smart Progression no ajusta mis pesos</a></li>
	<li><a href="#interrupted-workout">Mi entrenamiento se ha interrumpido</a></li>
	<li><a href="#your-data">Dónde se guardan tus datos</a></li>
	<li><a href="#settings">Unidades, inicio de semana e idioma</a></li>
	<li><a href="#analytics">Desactivar el análisis de uso</a></li>
	<li><a href="#requirements">Requisitos</a></li>
	<li><a href="#bugs-and-requests">Informar de un error o pedir una función</a></li>
</ul>

<h2 id="contacting-us">Contactar con nosotros</h2>

<p>Escribe a <a href="mailto:info@eassy.app">info@eassy.app</a>.</p>

<p>Si nos informas de un problema, nos ayuda mucho que incluyas:</p>

<ul>
	<li>qué esperabas que pasara y qué pasó en su lugar;</li>
	<li>el modelo de tu iPhone y la versión de iOS, y el modelo de tu Apple Watch si lo usas;</li>
	<li>
		la versión de eassy: en <strong>Tú</strong> → <strong>Tus dispositivos</strong> →
		<strong>Apple Watch</strong> aparecen la versión de la app y también la de la app del reloj;
	</li>
	<li>cuándo pasó, más o menos, y si pasa siempre o solo de vez en cuando;</li>
	<li>una captura o una grabación de pantalla, si el problema se ve.</li>
</ul>

<p>
	No nos envíes capturas de nada que consideres privado: para investigar la mayoría de los problemas
	no necesitamos tus datos de salud.
</p>

<h2 id="apple-health">Apple Health no se sincroniza</h2>

<p>
	Los permisos de Apple Health se conceden por tipo de dato, y iOS no les dice a las apps cuáles has
	rechazado. Si parece que faltan entrenamientos, frecuencia cardíaca, sueño o medidas corporales,
	comprueba qué puede leer eassy realmente:
</p>

<p>
	Abre la app <strong>Salud</strong>, ve a <strong>Compartir</strong> → <strong>Apps y servicios</strong>
	→ <strong>eassy</strong> y activa las categorías que quieras que use eassy.
</p>

<p>
	Algo que suele sorprender: conceder el acceso más tarde no trae todo el historial al instante. eassy
	importa los entrenamientos al abrir la app y en segundo plano, así que ábrela una o dos veces.
</p>

<p>
	Las funciones que dependen de Salud no mostrarán nada sin ella: la preparación para entrenar
	necesita el sueño, la variabilidad de la frecuencia cardíaca y la frecuencia cardíaca en reposo, y
	el equilibrio de entrenamiento necesita entrenamientos con datos de frecuencia cardíaca.
</p>

<h2 id="apple-watch">El Apple Watch no muestra el entrenamiento</h2>

<ul>
	<li>Comprueba que la app de eassy para el reloj está instalada: míralo en la app Watch del iPhone.</li>
	<li>
		Ten los dos dispositivos desbloqueados y cerca al empezar un entrenamiento, para que puedan
		conectarse la primera vez.
	</li>
	<li>
		Si el reloj y el iPhone no coinciden en lo que está pasando, finaliza el entrenamiento en
		cualquiera de los dos y volverán a quedar sincronizados.
	</li>
</ul>

<p>
	La frecuencia cardíaca y las calorías que mide el reloj se añaden al entrenamiento cuando termina,
	así que pueden aparecer un momento después de tocar Finalizar, no al instante.
</p>

<h2 id="live-activity">La pantalla de bloqueo o la Dynamic Island no muestran el entrenamiento</h2>

<p>
	Las Actividades en directo necesitan permiso de notificaciones. Ve a <strong>Ajustes</strong> →
	<strong>Notificaciones</strong> → <strong>eassy</strong> y comprueba que
	<strong>Actividades en directo</strong> está permitido.
</p>

<p>
	Un modo de concentración, el modo de bajo consumo o empezar un entrenamiento desde la muñeca con el
	iPhone bloqueado pueden hacer que tarde en aparecer. Debería ponerse al día la próxima vez que desbloquees
	el iPhone.
</p>

<h2 id="readiness">La preparación para entrenar indica «Creando tu base»</h2>

<p>
	Es lo normal en una instalación nueva, y es a propósito. La preparación para entrenar compara
	el día de hoy con lo que es normal para <em>ti</em> (tu propio sueño, tu variabilidad de la
	frecuencia cardíaca y tu frecuencia cardíaca en reposo durante las semanas anteriores), no con una
	media de la población.
</p>

<p>
	Hasta que haya historial suficiente para que esa comparación tenga sentido, eassy muestra que
	todavía está aprendiendo en lugar de inventarse una puntuación. Sigue registrando entrenamientos y
	durmiendo con el reloj puesto, y se completará.
</p>

<h2 id="training-balance">El equilibrio de entrenamiento indica «Sin datos»</h2>

<p>
	El equilibrio de entrenamiento compara tu carga de entrenamiento reciente con la carga a largo
	plazo a la que se ha adaptado tu cuerpo. Para calcularlo necesita historial de entrenamientos, y
	cuando no tiene suficiente muestra <strong>Sin datos</strong> en lugar de un 0,00 inventado.
</p>

<p>
	Mientras la base a largo plazo se sigue completando, el valor se muestra, pero marcado como aún en
	desarrollo. Los días de descanso no lo estropean: simplemente bajan el cociente, que es justo lo que
	tienen que hacer.
</p>

<h2 id="smart-progression">Smart Progression no ajusta mis pesos</h2>

<p>Hay varios motivos por los que puede estar manteniéndolos:</p>

<ul>
	<li>
		<strong>Fase de aprendizaje.</strong> Smart Progression espera a que hayas registrado
		<strong>cinco entrenamientos en eassy</strong> antes de cambiar ningún objetivo. Los
		entrenamientos importados de Apple Health no cuentan: solo las sesiones que has registrado en la
		app.
	</li>
	<li>
		<strong>Está en Ninguno.</strong> Compruébalo en <strong>Tú</strong> →
		<strong>Perfil de entrenamiento</strong> → <strong>Smart Progression</strong>.
	</li>
	<li>
		<strong>Preparación baja.</strong> En un día de preparación baja, el sistema mantiene los
		objetivos a propósito en lugar de apretarte.
	</li>
	<li>
		<strong>Un parón largo.</strong> Tras varias semanas sin entrenar, mantiene tu objetivo anterior
		en lugar de interpretar el descanso como que «ahora eres más fuerte».
	</li>
	<li>
		<strong>Algunos ejercicios nunca progresan solos.</strong> Los de movilidad y los pliométricos
		los ajustas tú, a propósito.
	</li>
</ul>

<p>
	Cuando ajusta algo, el valor modificado lleva una pequeña marca verde. Al tocarla, te explica
	exactamente por qué ha cambiado el objetivo.
</p>

<h2 id="interrupted-workout">Mi entrenamiento se ha interrumpido</h2>

<p>
	Si eassy se cierra, falla o el iPhone se reinicia a mitad de un entrenamiento, al volver a abrir la
	app se recupera la sesión donde la dejaste, con las series que ya habías registrado. No tienes que
	empezar de nuevo.
</p>

<p>
	Las copias de recuperación duran poco a propósito, así que recupera la sesión el mismo día y no días
	después.
</p>

<h2 id="your-data">Dónde se guardan tus datos</h2>

<p>
	eassy no necesita cuenta, y tu historial de entrenamientos, tus plantillas y tu perfil se guardan
	<strong>en tu iPhone</strong>: no en una cuenta en la nube de eassy, ni en iCloud ni en CloudKit.
</p>

<p>Esto tiene una consecuencia que conviene conocer antes de que te afecte:</p>

<ul>
	<li>
		si borras la app o pierdes el dispositivo, puedes perder esos datos, y como nunca recibimos una
		copia, no podemos recuperarlos por ti;
	</li>
	<li>
		una copia de seguridad cifrada del iPhone (en iCloud o en un ordenador) es la forma de
		conservarlos al cambiar de dispositivo.
	</li>
</ul>

<p>
	Los entrenamientos que hayas guardado en Apple Health siguen en Apple Health pase lo que pase, y se
	gestionan desde allí.
</p>

<h2 id="settings">Unidades, inicio de semana e idioma</h2>

<p>
	Las unidades de peso y de distancia, y el día en que empieza tu semana, están en la pantalla
	<strong>Tú</strong>. Las unidades de peso también se pueden cambiar para un ejercicio concreto.
</p>

<p>
	eassy está disponible en inglés, ucraniano, alemán, francés, español y portugués (Portugal), y usa
	el idioma de tu iPhone. Puedes cambiarlo en <strong>Tú</strong> → <strong>Idioma</strong>.
</p>

<h2 id="analytics">Desactivar el análisis de uso</h2>

<p>
	eassy recoge datos de uso anónimos (qué funciones se usan y cifras resumen, como cuánto ha durado
	un entrenamiento) para que podamos mejorar la app. Nunca incluyen tus datos de Apple Health, tus medidas corporales ni los
	nombres de tus entrenamientos.
</p>

<p>
	Puedes desactivarlo cuando quieras en <strong>Tú</strong> → <strong>Privacidad</strong> →
	<strong>Análisis de uso</strong>. Nada de la app depende de ello. La
	<a href={href('/privacy-policy')}>Política de privacidad</a> detalla exactamente qué se recoge y qué
	no.
</p>

<h2 id="requirements">Requisitos</h2>

<ul>
	<li>iPhone con iOS 26.4 o posterior.</li>
	<li>Apple Watch con watchOS 26.4 o posterior, para la app del reloj.</li>
	<li>Apple Health, para las funciones de preparación, frecuencia cardíaca y carga de entrenamiento. Opcional.</li>
	<li>
		Algunos textos de coaching generados con IA en el dispositivo requieren un dispositivo compatible
		con Apple Intelligence. Si no está disponible, eassy muestra textos ya escritos en lugar de no
		mostrar nada.
	</li>
</ul>

<h2 id="bugs-and-requests">Informar de un error o pedir una función</h2>

<p>
	Las dos cosas, a <a href="mailto:info@eassy.app">info@eassy.app</a>. Las peticiones de funciones se
	leen de verdad: una buena descripción del problema de entrenamiento que intentas resolver nos sirve
	mucho más que una solución propuesta.
</p>

<p>
	Si eassy te resulta útil, una valoración en el
	<a href={APP_STORE_URL} rel="noopener noreferrer">App Store</a> ayuda más de lo que crees.
</p>

<p>
	Consulta también la <a href={href('/privacy-policy')}>Política de privacidad</a> y los
	<a href={href('/terms-and-conditions')}>Términos y condiciones</a>.
</p>
