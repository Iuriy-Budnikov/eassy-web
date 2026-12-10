<script module lang="ts">
	/** The page's head tags; the body below is the page itself. */
	export const meta = {
		title: "Suporte — eassy",
		description:
			"Ajuda com a eassy: sincronização com o Apple Health, Apple Watch, Atividades em direto, prontidão de treino, equilíbrio de treino, Progressão Inteligente e onde ficam os teus dados.",
		ogDescription:
			"Respostas às dúvidas mais comuns sobre a eassy e como nos contactar: Apple Health, Apple Watch, Atividades em direto, métricas de treino e os teus dados."
	};
</script>

<script lang="ts">
	import { APP_STORE_URL } from '$lib';
	import { href } from '$lib/i18n';
</script>

<h1>Suporte</h1>

<p>
	Alguma coisa não funciona, ou não se comporta como esperavas? Envia um email para
	<a href="mailto:info@eassy.app">info@eassy.app</a> e uma pessoa vai lê-lo. Normalmente respondemos
	em dois ou três dias úteis.
</p>

<p>
	A maior parte das perguntas que recebemos repete-se, por isso talvez encontres a resposta mais
	depressa aqui em baixo.
</p>

<ul class="toc">
	<li><a href="#contacting-us">Contactar-nos</a></li>
	<li><a href="#apple-health">O Apple Health não sincroniza</a></li>
	<li><a href="#apple-watch">O meu Apple Watch não mostra o treino</a></li>
	<li><a href="#live-activity">O ecrã bloqueado ou a Dynamic Island não mostram o treino</a></li>
	<li><a href="#readiness">A prontidão de treino diz «A criar a tua base»</a></li>
	<li><a href="#training-balance">O equilíbrio de treino diz «Sem dados»</a></li>
	<li><a href="#smart-progression">A Progressão Inteligente não ajusta os meus pesos</a></li>
	<li><a href="#interrupted-workout">O meu treino foi interrompido</a></li>
	<li><a href="#your-data">Onde ficam os teus dados</a></li>
	<li><a href="#settings">Unidades, início da semana e idioma</a></li>
	<li><a href="#analytics">Desativar a análise de utilização</a></li>
	<li><a href="#requirements">Requisitos</a></li>
	<li><a href="#bugs-and-requests">Reportar um erro ou pedir uma funcionalidade</a></li>
</ul>

<h2 id="contacting-us">Contactar-nos</h2>

<p>Envia um email para <a href="mailto:info@eassy.app">info@eassy.app</a>.</p>

<p>Se estiveres a reportar um problema, ajuda muito se incluíres:</p>

<ul>
	<li>o que esperavas que acontecesse e o que aconteceu em vez disso;</li>
	<li>o modelo do iPhone e a versão do iOS, e o modelo do Apple Watch, se o usares;</li>
	<li>
		a versão da eassy: em <strong>Eu</strong> → <strong>Os Seus Dispositivos</strong> →
		<strong>Apple Watch</strong> vês a versão da app e também a da app do relógio;
	</li>
	<li>mais ou menos quando aconteceu, e se acontece sempre ou só de vez em quando;</li>
	<li>uma captura de ecrã ou gravação de ecrã, se o problema for visível.</li>
</ul>

<p>
	Não envies capturas de nada que consideres privado: não precisamos dos teus dados de saúde para
	investigar a maioria dos problemas.
</p>

<h2 id="apple-health">O Apple Health não sincroniza</h2>

<p>
	As autorizações do Apple Health são dadas por tipo de dados, e o iOS não diz às apps quais é que
	recusaste. Se parecer que faltam treinos, frequência cardíaca, sono ou medidas corporais, confirma o
	que a eassy pode de facto ler:
</p>

<p>
	Abre a app <strong>Saúde</strong> e vai a <strong>Partilha</strong> → <strong>Apps e serviços</strong>
	→ <strong>eassy</strong>, e ativa as categorias que queres que a eassy use.
</p>

<p>
	Atenção: dar acesso mais tarde não traz tudo de imediato. A eassy importa os treinos
	quando abres a app e em segundo plano, por isso abre-a uma ou duas vezes.
</p>

<p>
	As funcionalidades que dependem do Saúde não funcionam sem ele: a prontidão de treino precisa do
	sono, da variabilidade da frequência cardíaca e da frequência cardíaca em repouso, e o equilíbrio de
	treino precisa de treinos com dados de frequência cardíaca.
</p>

<h2 id="apple-watch">O meu Apple Watch não mostra o treino</h2>

<ul>
	<li>Confirma na app Watch do iPhone que a eassy está instalada no relógio.</li>
	<li>
		Mantém os dois dispositivos desbloqueados e perto um do outro quando começas um treino, para a
		primeira ligação entre eles se concluir.
	</li>
	<li>
		Se o relógio e o iPhone não estiverem de acordo sobre o que está a acontecer, terminar o treino em
		qualquer um dos dois volta a pô-los em sintonia.
	</li>
</ul>

<p>
	A frequência cardíaca e as calorias medidas pelo relógio juntam-se ao treino quando ele termina, por
	isso podem aparecer um momento depois de tocares em Terminar, e não de imediato.
</p>

<h2 id="live-activity">O ecrã bloqueado ou a Dynamic Island não mostram o treino</h2>

<p>
	As Atividades em direto precisam da autorização de notificações. Vai a <strong>Definições</strong> →
	<strong>Notificações</strong> → <strong>eassy</strong> e confirma que as
	<strong>Atividades em direto</strong> estão permitidas.
</p>

<p>
	Um modo de concentração, o modo de poupança de energia ou começar um treino no pulso com o iPhone
	bloqueado podem atrasá-la. Deve aparecer da próxima vez que desbloqueares o telemóvel.
</p>

<h2 id="readiness">A prontidão de treino diz «A criar a tua base»</h2>

<p>
	É normal numa instalação nova, e é de propósito. A prontidão de treino compara o dia de hoje com
	o <em>teu</em> normal (o teu sono, a variabilidade da frequência cardíaca e a frequência cardíaca em
	repouso nas semanas anteriores) e não com uma média da população.
</p>

<p>
	Enquanto não houver histórico suficiente para essa comparação fazer sentido, a eassy mostra que
	ainda está a aprender em vez de inventar uma pontuação. Continua a registar treinos e a usar o
	relógio durante a noite, e ela vai aparecer.
</p>

<h2 id="training-balance">O equilíbrio de treino diz «Sem dados»</h2>

<p>
	O equilíbrio de treino compara a tua carga de treino recente com a carga de longo prazo a que o teu
	corpo se adaptou. Precisa de histórico de treinos para a calcular e, quando não tem o suficiente,
	mostra <strong>Sem dados</strong> em vez de um 0,00 inventado.
</p>

<p>
	Enquanto a base de longo prazo ainda está a ser preenchida, o valor aparece, mas assinalado como
	ainda em desenvolvimento. Os dias de descanso não o estragam: só baixam o rácio, que é precisamente
	a ideia.
</p>

<h2 id="smart-progression">A Progressão Inteligente não ajusta os meus pesos</h2>

<p>Há algumas razões para os valores se manterem:</p>

<ul>
	<li>
		<strong>Fase de aprendizagem.</strong> A Progressão Inteligente espera até teres registado
		<strong>cinco treinos na eassy</strong> antes de alterar qualquer objetivo. Os treinos importados
		do Apple Health não contam para isto, só as sessões que registaste de facto na app.
	</li>
	<li>
		<strong>Está definida como Nenhum.</strong> Vê em <strong>Eu</strong> →
		<strong>Perfil de Treino</strong> → <strong>Progressão Inteligente</strong>.
	</li>
	<li>
		<strong>Prontidão baixa.</strong> Num dia de prontidão baixa, a Progressão Inteligente mantém os
		objetivos de propósito em vez de te puxar mais.
	</li>
	<li>
		<strong>Uma paragem longa.</strong> Depois de várias semanas sem treinar, mantém o teu objetivo
		anterior em vez de interpretar a pausa como «agora estás mais forte».
	</li>
	<li>
		<strong>Alguns movimentos nunca progridem sozinhos.</strong> Os exercícios de mobilidade e
		pliométricos seguem o teu ritmo, por definição.
	</li>
</ul>

<p>
	Quando ajusta alguma coisa, o valor alterado leva uma pequena marca verde. Se tocares nela, vês
	exatamente porque é que o objetivo mudou.
</p>

<h2 id="interrupted-workout">O meu treino foi interrompido</h2>

<p>
	Se a eassy fechar, falhar ou o telemóvel reiniciar a meio de um treino, ao reabrir a app a sessão é
	recuperada onde a deixaste, incluindo as séries que já tinhas registado. Não precisas de começar de
	novo.
</p>

<p>
	Os dados de recuperação só ficam guardados pouco tempo, de propósito, por isso recupera a sessão no mesmo dia e
	não dias depois.
</p>

<h2 id="your-data">Onde ficam os teus dados</h2>

<p>
	A eassy não exige conta, e o teu histórico de treinos, os modelos e o perfil ficam
	<strong>no teu iPhone</strong>: não numa conta na nuvem da eassy, nem no iCloud ou no CloudKit.
</p>

<p>Isto tem uma consequência importante, que convém saber antes que faça falta:</p>

<ul>
	<li>
		apagar a app ou perder o dispositivo pode fazer-te perder esses dados e, como nunca recebemos uma
		cópia, não os podemos recuperar por ti;
	</li>
	<li>
		uma cópia de segurança encriptada do iPhone (cópia de segurança em iCloud ou num computador) é a
		forma de os preservar de um dispositivo para outro.
	</li>
</ul>

<p>
	Os treinos que gravaste no Apple Health ficam lá de qualquer forma, e são geridos a partir daí.
</p>

<h2 id="settings">Unidades, início da semana e idioma</h2>

<p>
	As unidades de peso e de distância, e o dia em que começa a tua semana, estão no ecrã
	<strong>Eu</strong>. A unidade de peso também pode ser alterada para um exercício específico.
</p>

<p>
	A eassy está disponível em inglês, ucraniano, alemão, francês, espanhol e português (Portugal), e
	segue o idioma do iPhone. Podes mudá-lo em
	<strong>Eu</strong> → <strong>Idioma</strong>.
</p>

<h2 id="analytics">Desativar a análise de utilização</h2>

<p>
	A eassy regista informação anónima de utilização (que funcionalidades são usadas e valores de
	resumo, como quanto tempo durou um treino) para podermos melhorar a app. Nunca inclui os teus dados do Apple Health, as tuas medidas
	corporais nem os nomes dos teus treinos.
</p>

<p>
	Podes desativá-la a qualquer momento em <strong>Eu</strong> → <strong>Privacidade</strong> →
	<strong>Análise de Utilização</strong>. Nada na app depende dela. A
	<a href={href('/privacy-policy')}>Política de Privacidade</a> indica exatamente o que é e o que não é
	recolhido.
</p>

<h2 id="requirements">Requisitos</h2>

<ul>
	<li>iPhone com iOS 26.4 ou posterior.</li>
	<li>Apple Watch com watchOS 26.4 ou posterior, para a app do relógio.</li>
	<li>Apple Health, para as funcionalidades de prontidão, frequência cardíaca e carga de treino. Opcional.</li>
	<li>
		Alguns textos de treino, gerados por IA no próprio dispositivo, exigem o Apple Intelligence.
		Onde não estiver disponível, a eassy mostra textos escritos previamente em vez de não mostrar
		nada.
	</li>
</ul>

<h2 id="bugs-and-requests">Reportar um erro ou pedir uma funcionalidade</h2>

<p>
	Uns e outros vão para <a href="mailto:info@eassy.app">info@eassy.app</a>. Os pedidos de funcionalidades
	são mesmo lidos: uma boa descrição do problema de treino que estás a tentar resolver é-nos muito
	mais útil do que uma solução proposta.
</p>

<p>
	Se a eassy te tem sido útil, uma avaliação na
	<a href={APP_STORE_URL} rel="noopener noreferrer">App Store</a> ajuda mais do que imaginas.
</p>

<p>
	Vê também a <a href={href('/privacy-policy')}>Política de Privacidade</a> e os
	<a href={href('/terms-and-conditions')}>Termos e Condições</a>.
</p>
