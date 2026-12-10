/**
 * The Feature landings' copy in European Portuguese, translated from
 * en-features.ts (docs/translation.md). Part of `pt`, as `features`.
 */
export default {
	/** The tiles linking the Feature landings to each other. */
	more: 'Mais da eassy.',
	open: 'Saber mais',
	watchSummary: 'Regista cada série, o descanso e a frequência cardíaca no pulso.',

	readiness: {
		meta: {
			title: 'Prontidão de treino: recuperação diária a partir da VFC (HRV) e do sono — eassy',
			description:
				'A prontidão de treino transforma o sono, a VFC, a frequência cardíaca em repouso e a carga de treino recente numa pontuação diária, comparada com a tua própria base dos últimos 28 dias. Grátis para iPhone e Apple Watch.',
			ldDescription:
				'Uma app de treino de força para iPhone e Apple Watch com prontidão de treino, uma pontuação diária de recuperação a partir do sono, da VFC, da frequência cardíaca em repouso e da carga de treino.'
		},
		name: 'Prontidão de treino',
		link: 'Mais sobre a prontidão de treino',
		summary: 'Uma pontuação diária a partir do sono, da VFC, da frequência cardíaca em repouso e da carga de treino.',
		eyebrow: 'Prontidão de treino',
		title: 'Sabe quão recuperado estás antes da primeira série.',
		lead: 'Todas as manhãs, a eassy lê o sono, a VFC e a frequência cardíaca em repouso no Apple Health, pesa o que os últimos treinos te exigiram e <strong>transforma tudo numa pontuação de 0 a 100 %</strong>.',
		points: [
			{
				title: 'Quatro sinais, uma pontuação.',
				body: 'O sono, a variabilidade da frequência cardíaca, a frequência cardíaca em repouso e a carga de treino são avaliados um a um e depois combinados no número que vês.'
			},
			{
				title: 'Comparada contigo.',
				body: 'Cada sinal é comparado com os teus próprios últimos 28 dias, não com uma média da população. Um dia normal para ti aparece como normal.'
			},
			{
				title: 'Um problema real conta.',
				body: 'Uma noite curta ou uma semana muito mais pesada baixam a pontuação, mesmo que tudo o resto pareça bem. Não se dilui na média.'
			},
			{
				title: 'Muda o plano.',
				body: 'Num dia de prontidão Moderada, a Progressão Inteligente sugere só o aumento mais pequeno. Num dia de prontidão Baixa ou Fraca, mantém os teus objetivos.'
			},
			{
				title: 'Sem números inventados.',
				body: 'Enquanto não houver histórico suficiente para comparar, a eassy mostra que está a criar a tua base em vez de dar uma pontuação.'
			}
		],
		table: {
			title: 'Cinco níveis.',
			intro: 'O nível dá o tom do dia. É um guia, não uma regra: podes começar qualquer treino.',
			columns: ['Nível', 'Pontuação', 'O que significa'],
			rows: [
				['Máxima', 'acima de 95 %', 'A tua recuperação está excecional. Um bom dia para uma sessão exigente ou um novo recorde.'],
				['Alta', '75 % a 94 %', 'Estás bem recuperado e pronto para a sessão planeada, incluindo trabalho de intensidade moderada ou alta.'],
				['Moderada', '50 % a 74 %', 'Podes treinar, mas mantém a tua carga habitual e privilegia trabalho controlado e de qualidade.'],
				['Baixa', '25 % a 49 %', 'A recuperação está atrasada. Mantém o dia de hoje leve: mobilidade, aeróbico fácil, técnica ou recuperação ativa.'],
				['Fraca', 'abaixo de 25 %', 'A fadiga está elevada. Hoje, o melhor é descansar ou fazer só movimento muito leve.']
			]
		},
		note: 'A prontidão de treino é uma orientação, não um diagnóstico. Precisa de acesso ao Apple Health e funciona melhor com o Apple Watch. Os teus dados de sono, VFC e frequência cardíaca nunca saem do teu iPhone.',
		faq: [
			{
				q: 'O que é uma boa pontuação de prontidão de treino?',
				a: 'Alta e Máxima, a partir de 75 %, querem dizer que estás bem recuperado. Moderada é um dia normal de treino. Baixa e Fraca, abaixo de 50 %, são dias para manter leves.'
			},
			{
				q: 'Preciso de um Apple Watch?',
				a: 'Funciona melhor com um. A VFC e a frequência cardíaca em repouso vêm do Apple Health, e é o Apple Watch que as regista durante a noite. Sem elas, a eassy continua a registar e a planear o teu treino.'
			},
			{
				q: 'Quando recebo a primeira pontuação?',
				a: 'Assim que a eassy tiver histórico teu suficiente para comparar. Até lá, mostra que está a criar a tua base. Quantas mais noites e treinos o Apple Health já tiver, mais cedo isso acontece.'
			},
			{
				q: 'Os meus dados de saúde são partilhados?',
				a: 'Não. O sono, a VFC e a frequência cardíaca são lidos no teu iPhone e nunca saem de lá. Não há conta nem cópia num servidor.'
			},
			{
				q: 'Em que é diferente do equilíbrio de treino?',
				a: 'A prontidão de treino fala de hoje: quão recuperado estás. O equilíbrio de treino fala da tendência: como a tua última semana de treino se compara com as seis anteriores.'
			}
		]
	},

	progression: {
		meta: {
			title: 'App de sobrecarga progressiva: Progressão Inteligente — eassy',
			description:
				'A Progressão Inteligente sugere pequenos aumentos de peso ou repetições quando os mereces, a partir do que levantaste de facto. Cinco níveis, e mantém tudo igual depois de uma pausa ou num dia de prontidão baixa. Grátis para iPhone e Apple Watch.',
			ldDescription:
				'Uma app de treino de força para iPhone e Apple Watch com Progressão Inteligente, que aplica a sobrecarga progressiva ao definir os teus próximos pesos e repetições a partir dos treinos que registas.'
		},
		name: 'Progressão Inteligente',
		link: 'Mais sobre a Progressão Inteligente',
		summary: 'O teu próximo peso ou repetição, definido a partir do que levantaste de facto.',
		eyebrow: 'Progressão Inteligente',
		title: 'Sobrecarga progressiva, sem fazeres contas.',
		lead: 'Ficar mais forte é fazer um pouco mais ao longo do tempo. <strong>A Progressão Inteligente define os teus próximos pesos e repetições a partir do que levantaste de facto</strong>, para que cada treino comece com um objetivo que mereceste.',
		points: [
			{
				title: 'Primeiro, aprende.',
				body: 'Nos primeiros cinco treinos que registas na eassy, só observa. Os treinos importados do Apple Health não contam para esses cinco.'
			},
			{
				title: 'Pronta quando começas.',
				body: 'Começa um treino a partir de um modelo e a primeira série já mostra o novo objetivo. Uma pequena etiqueta ▲ marca o que mudou, e um toque explica porquê.'
			},
			{
				title: 'Cada exercício ao seu ritmo.',
				body: 'Os compostos pesados avançam mais devagar e exigem que atinjas o objetivo. Os exercícios de isolamento sobem com um passo mais suave, os compostos com halteres aumentam repetições antes do peso e a mobilidade não progride de todo.'
			},
			{
				title: 'Sabe quando manter.',
				body: 'Depois de uma pausa de várias semanas, mantém o teu último objetivo em vez de assumir que ficaste mais forte. Num dia de prontidão Moderada dá o passo mais pequeno; num dia de prontidão Baixa ou Fraca, mantém.'
			},
			{
				title: 'A decisão é sempre tua.',
				body: 'Podes mudar qualquer sugestão na própria série, antes de levantar.'
			}
		],
		table: {
			title: 'Cinco níveis.',
			intro: 'Escolhe quanto queres puxar em Perfil de Treino. Standard é o nível predefinido.',
			columns: ['Nível', 'A cada 2 semanas', 'Ideal para'],
			rows: [
				['Nenhum', '0 %', 'Sem progressão automática. Os pesos e as repetições ficam onde os definiste, para trabalho técnico ou uma fase de manutenção.'],
				['Baixo', '+2 %', 'Progressão suave e gradual. Uma escolha segura para iniciantes ou para quem regressa após uma pausa.'],
				['Standard', '+5 %', 'Progressão equilibrada para a maioria dos objetivos, da força ao músculo e à forma física geral, sem exagerar.'],
				['Alto', '+8 %', 'Progressão mais rápida e exigente, para praticantes experientes que querem ganhos mais rápidos.'],
				['Extremo', '+10 %', 'Progressão agressiva para praticantes experientes com objetivos avançados, que aguentam um esforço elevado.']
			]
		},
		note: '',
		faq: [
			{
				q: 'O que é a sobrecarga progressiva?',
				a: 'É pedir um pouco mais aos músculos ao longo do tempo, com mais peso, repetições ou séries, para que continuem a adaptar-se. A Progressão Inteligente faz as contas: vê o que levantaste da última vez e define o passo seguinte.'
			},
			{
				q: 'Quanto acrescenta?',
				a: 'No nível Standard, cerca de 5 % a cada duas semanas, em média. Os compostos pesados avançam mais devagar do que os exercícios de isolamento, e os exercícios com halteres aumentam repetições antes do peso.'
			},
			{
				q: 'Porque é que o meu peso não subiu?',
				a: 'A Progressão Inteligente só sobe quando atingiste o objetivo da última vez. Também mantém tudo igual depois de uma pausa de várias semanas, num dia de prontidão baixa e durante os teus primeiros cinco treinos, enquanto aprende.'
			},
			{
				q: 'Posso desligá-la?',
				a: 'Sim. Põe a Progressão Inteligente em Nenhum, no Perfil de Treino, e os teus pesos e repetições ficam exatamente onde os definiste.'
			},
			{
				q: 'É grátis?',
				a: 'Sim. Todos os níveis são grátis, para toda a gente.'
			}
		]
	},

	balance: {
		meta: {
			title: 'Equilíbrio de treino: o rácio agudo:crónico da tua carga de treino — eassy',
			description:
				'O equilíbrio de treino compara a tua carga de treino dos últimos 7 dias com a dos últimos 42, o rácio agudo:crónico, e mostra se estás em Ótimo, em Destreino ou com risco mais elevado. Grátis para iPhone e Apple Watch.',
			ldDescription:
				'Uma app de treino de força para iPhone e Apple Watch com equilíbrio de treino, que acompanha o rácio agudo:crónico da tua carga de treino.'
		},
		name: 'Equilíbrio de treino',
		link: 'Mais sobre o equilíbrio de treino',
		summary: 'A tua última semana de treino face às seis semanas anteriores.',
		eyebrow: 'Equilíbrio de treino',
		title: 'Aumenta a carga ao ritmo que o teu corpo aguenta.',
		lead: 'O equilíbrio de treino compara a tua carga de treino da última semana com a carga a que o teu corpo se adaptou nas últimas seis. <strong>O rácio mostra se estás a construir, a manter ou a puxar de mais</strong>.',
		points: [
			{
				title: 'Agudo contra crónico.',
				body: 'A carga aguda é uma média de 7 dias e a crónica uma de 42, com os dias mais recentes a contar mais. O equilíbrio de treino é a primeira dividida pela segunda.'
			},
			{
				title: 'Esforço, na musculação.',
				body: 'A carga de um treino de força são os minutos multiplicados pelo esforço que indicas no fim. A frequência cardíaca quase não sobe enquanto levantas, por isso faria uma sessão dura parecer fácil.'
			},
			{
				title: 'Frequência cardíaca, no cardio.',
				body: 'Corrida, bicicleta e outro cardio contam pelos minutos que passaste em cada uma das tuas zonas de frequência cardíaca, lidos do Apple Health.'
			},
			{
				title: 'A tendência, não o dia.',
				body: 'Um valor alto pode ser um bloco intenso de propósito; vários seguidos merecem atenção. O gráfico mostra 7 dias, 4 semanas ou 6 meses.'
			},
			{
				title: 'Honesto desde o primeiro dia.',
				body: 'Enquanto a base de 42 dias se completa, a eassy mostra o valor mas marca-o como em desenvolvimento, e mostra «Sem dados» em vez de um 0,00 inventado.'
			}
		],
		table: {
			title: 'Quatro zonas.',
			intro: 'Rácio TL = ATL / CTL: carga de treino aguda sobre carga de treino crónica. A zona depende de onde o valor cai.',
			columns: ['Zona', 'Rácio', 'O que significa'],
			rows: [
				['Risco elevado', 'acima de 1,50', 'A tua carga recente está bastante acima da tua base. Pode ser um bloco intenso de propósito, mas mantê-la sem recuperação aumenta o risco de sobrecarga.'],
				['Risco médio', '1,30 a 1,50', 'Estás a treinar acima do teu intervalo habitual. Uma sobrecarga breve pode ajudar; vigia a recuperação e não fiques aqui vários dias seguidos.'],
				['Ótimo', '0,80 a 1,30', 'O ponto ideal: um equilíbrio sólido entre stress e recuperação, que favorece o progresso.'],
				['Destreino', 'abaixo de 0,80', 'A tua carga recente está abaixo da tua base. Não faz mal enquanto recuperas, mas ficar aqui muito tempo vai-te custando forma física.']
			]
		},
		note: 'O equilíbrio de treino descreve a tua carga de treino; não prevê lesões. Precisa de acesso ao Apple Health para ler os treinos e a frequência cardíaca, que nunca saem do teu iPhone.',
		faq: [
			{
				q: 'O que é o rácio agudo:crónico de carga de treino?',
				a: 'A tua carga de treino recente dividida pela carga a mais longo prazo. Na eassy, a carga aguda é uma média de 7 dias e a crónica uma de 42. Entre 0,80 e 1,30, estás a treinar a um ritmo a que o teu corpo está habituado.'
			},
			{
				q: 'O que é um bom equilíbrio de treino?',
				a: 'Entre 0,80 e 1,30, a zona Ótimo. Acima de 1,30 estás a aumentar a carga mais depressa do que o habitual; abaixo de 0,80 estás a fazer menos do que aquilo a que o teu corpo se adaptou.'
			},
			{
				q: 'Como é calculada a carga na musculação?',
				a: 'São os minutos do treino multiplicados pelo esforço da sessão que indicas no fim. Um treino sem esforço indicado conta na mesma, com um valor intermédio no lugar.'
			},
			{
				q: 'Quanto tempo demora até ser fiável?',
				a: 'A média crónica cobre 42 dias, por isso o quadro estabiliza ao fim de cerca de seis semanas. Até lá, a eassy marca a base como em desenvolvimento.'
			},
			{
				q: 'Em que é diferente da prontidão de treino?',
				a: 'O equilíbrio de treino fala da tua carga ao longo de semanas. A prontidão de treino fala de hoje: quão recuperado estás, a partir do sono, da VFC, da frequência cardíaca em repouso e dessa mesma carga.'
			}
		]
	}
};
