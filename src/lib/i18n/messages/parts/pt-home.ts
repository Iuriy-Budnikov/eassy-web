/**
 * The homepage's copy in European Portuguese (pt-PT), translated from
 * en-home.ts (docs/translation.md). Part of `pt`, as `home`.
 */
export default {
	meta: {
		title: 'eassy — Menos app. Mais treino.',
		description:
			'App de treino de força gratuita para iPhone e Apple Watch. Regista os treinos no ginásio, percebe a tua prontidão e acompanha a evolução. Sem conta.',
		share: 'App de treino de força simples e gratuita para iPhone e Apple Watch.',
		ldDescription:
			'Uma app de registo de treino de força para iPhone e Apple Watch, com prontidão de treino, Progressão Inteligente, modelos de treino e integração com o Apple Health.'
	},

	hero: {
		/** The badge over the headline. */
		badge: 'Grátis para iPhone e Apple Watch',
		title: ['Cada repetição.', 'No teu pulso.'],
		alt: 'A eassy no Apple Watch Ultra a meio de um treino: a série 2 de supino inclinado com halteres começa, termina e fica registada com 10 repetições de 60 lb, e o temporizador de descanso arranca.',
		pricing: [
			'Grátis na App Store para iPhone e Apple Watch.',
			'Sem conta. Os teus dados ficam no teu iPhone.'
		]
	},

	highlights: {
		title: 'Vê os destaques.',
		label: 'Destaques',
		tablist: 'Lista de separadores dos destaques',
		play: 'Reproduzir a galeria de destaques',
		pause: 'Pausar a galeria de destaques',
		replay: 'Voltar a reproduzir a galeria de destaques',
		cards: {
			wrist: {
				name: 'Regista no pulso',
				caption: 'Regista cada série no pulso. Peso, repetições e descanso no Apple Watch, com {accent}.',
				accent: 'a frequência cardíaca em tempo real',
				alt: 'Um atleta a meio de um swing com kettlebell num ginásio a preto e branco, com um Apple Watch Ultra de bracelete vermelha no pulso.'
			},
			readiness: {
				name: 'Prontidão de treino',
				caption:
					'{accent} junta o sono, a VFC, a frequência cardíaca em repouso e a carga recente numa pontuação diária.',
				accent: 'A prontidão de treino',
				alt: 'iPhone com o ecrã Hoje da eassy a 83% de prontidão alta, com Hidratação e Equilíbrio de treino por baixo.'
			},
			workout: {
				name: 'Um treino inteiro no pulso',
				caption: 'Escolhe um modelo, regista cada série, vê o resumo. {accent}.',
				accent: 'O treino corre todo no Apple Watch',
				alt: 'Três ecrãs do Apple Watch Ultra de um treino na eassy: a lista de modelos, a série seguinte de supino com barra e o resumo do treino terminado.'
			},
			'next-set': {
				name: 'Próxima série',
				caption: 'A próxima série espera-te no pulso, com o peso e as repetições prontos. {accent}.',
				accent: 'Basta um toque para a registar',
				alt: 'Um atleta apoia o antebraço numa barra entre séries, com um Apple Watch Ultra no pulso a mostrar a série seguinte de supino com barra na eassy.'
			},
			progression: {
				name: 'Progressão Inteligente',
				caption: 'A {accent} sugere aumentos pequenos e sensatos de peso ou repetições quando os mereces.',
				accent: 'Progressão Inteligente',
				alt: 'iPhone com uma sugestão da Progressão Inteligente de +5 lb na remada curvada com barra, 8 repetições a 140 lb. A primeira série é marcada no iPhone e, no mesmo instante, fica registada no Apple Watch Ultra ao lado, onde arranca o temporizador de descanso.'
			},
			effort: {
				name: 'Esforço',
				caption: 'No fim, indica quanto te custou. {accent}, com o treino.',
				accent: 'O esforço fica guardado no Apple Health',
				alt: 'Dois Apple Watch Ultra depois de um treino, virados um para o outro: o seletor «Adicionar Esforço» a passar de 5, «Algo difícil», para 7 e a descer até 3, e o resumo do treino com o botão «Adicionar Esforço».'
			},
			balance: {
				name: 'Equilíbrio de treino',
				caption: 'O {accent} mostra quando estás na zona produtiva ou a puxar de mais.',
				accent: 'equilíbrio de treino',
				alt: 'iPhone com o Equilíbrio de treino a 0,88, no ponto ideal, e um gráfico de sete dias dentro da faixa ótima.'
			}
		}
	},

	closer: {
		title: 'Vê mais de perto.',
		more: 'Mais sobre a eassy no Apple Watch',
		label: 'Momentos de um treino',
		stops: {
			start: {
				label: 'Início',
				title: 'Escolhe o treino de hoje.',
				body: 'Os teus modelos chegam sincronizados do iPhone, com os favoritos primeiro. Tocas num e já estás a treinar, com o telemóvel ainda no saco.',
				alt: 'A lista de modelos no Apple Watch Ultra a deslizar: Costas & Bicípites e Força Peito & Tríceps em Favoritos.'
			},
			set: {
				label: 'Série',
				title: 'Cada série, um toque.',
				body: 'A próxima série espera-te com o peso e as repetições. Ajusta qualquer um deles no pulso e marca-a como feita.',
				alt: 'Uma série no Apple Watch Ultra: supino inclinado com halteres, série 2 com 10 repetições e 60 lb, iniciada e confirmada.'
			},
			rest: {
				label: 'Descanso',
				title: 'Descanso cronometrado.',
				body: 'O temporizador de descanso arranca assim que a série fica registada, ao lado da tua frequência cardíaca.',
				alt: 'No Apple Watch Ultra a série fica marcada e o temporizador de descanso começa a contar, ao lado de uma frequência cardíaca de 134.'
			},
			effort: {
				label: 'Esforço',
				title: 'Diz quanto te custou.',
				body: 'Adiciona uma pontuação de esforço depois do treino. Fica guardada no Apple Health, com o próprio treino.',
				alt: 'O seletor «Adicionar Esforço» no Apple Watch Ultra a passar de 5, «Algo difícil», para 7 e a descer até 3.'
			},
			summary: {
				label: 'Fim',
				title: 'Vê o que fizeste.',
				body: 'Tempo, energia, exercícios, séries e volume assim que terminas, e o treino já vai a caminho do iPhone.',
				alt: 'O resumo pós-treino no Apple Watch Ultra a percorrer tempo, energia, exercícios, séries e volume.'
			}
		}
	},

	atmosphere: {
		recovery: 'Recuperar também é treinar.',
		progress: 'Cada série prepara a seguinte.',
		close: 'Tu treinas. A eassy trata do resto.'
	},

	readiness: {
		eyebrow: 'Prontidão de treino',
		title: 'Treina ao ritmo da tua recuperação.',
		lead: 'Há dias para bater recordes e dias para manter. <strong>A prontidão de treino transforma a tua recuperação numa pontuação diária</strong>, para saberes que dia é antes da primeira série.',
		alt: 'O ecrã Hoje da eassy no iPhone a 83% de prontidão alta; o botão ⓘ abre os Níveis de prontidão de treino, de Máxima, acima de 95%, até Baixa, e volta a fechar.',
		stat: 'sinais numa só pontuação, todos os dias',
		signals: [
			{
				name: 'Sono, VFC e frequência cardíaca em repouso.',
				body: 'Lidos do Apple Health e comparados com o teu normal das últimas semanas, não com uma média da população.'
			},
			{
				name: 'Carga de treino recente.',
				body: 'O que as últimas sessões te exigiram, a partir dos treinos que registas na eassy.'
			},
			{
				name: 'Muda o plano.',
				body: 'Num dia de prontidão baixa, a Progressão Inteligente mantém os teus objetivos em vez de te puxar mais.'
			},
			{
				name: 'Sem palpites.',
				body: 'Enquanto não houver histórico suficiente para comparar, a eassy mostra que está a criar a tua base em vez de inventar uma pontuação.'
			}
		],
		note: 'A prontidão precisa de acesso ao Apple Health e funciona melhor com o Apple Watch. Sem eles, a eassy continua a registar e a planear o teu treino.'
	},

	progress: {
		eyebrow: 'Progresso',
		title: 'A tua força, preto no branco.',
		lead: 'Cada série que registas completa o quadro. <strong>A eassy transforma-o no passo seguinte</strong>: mais peso, mais repetições ou o mesmo outra vez até estares pronto.',
		features: {
			progression: {
				eyebrow: 'Progressão Inteligente',
				title: 'Mais peso quando o mereces.',
				body: 'Depois de cinco treinos registados, a eassy começa a sugerir aumentos pequenos e sensatos de peso ou repetições, com base no que levantaste de facto. Depois de uma pausa longa ou num dia de prontidão baixa, mantém tudo igual.',
				strong: 'A decisão é sempre tua.',
				alt: 'Um treino da eassy no iPhone: remada curvada com barra a 140 lb com uma nota da Progressão Inteligente, +5 lb porque atingiste o objetivo da última vez; um toque abre a explicação.'
			},
			balance: {
				eyebrow: 'Equilíbrio de treino',
				title: 'Quando forçar, manter ou recuperar.',
				body: 'O equilíbrio de treino compara a tua carga recente com a carga a que o teu corpo se adaptou e mostra se estás em Ótimo, em Destreino ou com risco mais elevado.',
				strong: 'A tendência, não o dia.',
				alt: 'O ecrã Equilíbrio de treino no iPhone: um dedo percorre o gráfico de sete dias, dia a dia, de 1,17 até 1,28 e depois até 0,88, dentro da faixa ótima.'
			},
			trends: {
				eyebrow: 'Tendências',
				title: 'Progresso, sem ruído.',
				body: 'Carga, volume, duração e energia por semana, mês ou ano, cada um ao lado do período anterior. Os treinos do Apple Health completam o resto.',
				strong: 'Vê o todo sem perder o fio.',
				alt: 'O ecrã Tendências no iPhone, por mês: volume, duração, energia e carga de treino tocados um a um, com o gráfico a redesenhar-se para cada um face ao mês anterior.'
			}
		}
	},

	stats: {
		title: ['Tudo o que precisas para treinar.', 'E nada a mais.'],
		atLeast: '{n}+',
		price: '0 €',
		templates: 'modelos de treino para começar',
		exercises: 'exercícios na biblioteca',
		free: 'para descarregar e usar',
		accounts: 'contas para criar'
	},

	privacy: {
		eyebrow: 'Privacidade',
		title: 'O teu treino é só teu.',
		lead: 'Não há conta nem registo. <strong>O teu histórico de treinos, os modelos e o perfil ficam no teu iPhone</strong>, não numa nuvem da eassy, e nunca recebemos uma cópia. O Apple Health só é lido com a tua autorização, e os poucos dados de utilização anónimos que a app envia nunca incluem os teus dados de saúde nem os nomes dos treinos. Podes desativá-los.',
		link: 'Lê a política de privacidade'
	},

	faq: {
		title: 'Perguntas? Respostas.',
		groups: [
			{
				title: 'Antes de descarregares',
				items: [
					{ q: 'Quanto custa a eassy?', a: 'A eassy é gratuita para descarregar e usar.' },
					{
						q: 'Preciso de um Apple Watch?',
						a: 'Não. A eassy funciona por completo no iPhone. O Apple Watch acrescenta o registo do treino no pulso e mantém a sessão sincronizada.'
					},
					{ q: 'Tenho de criar uma conta?', a: 'Não. Não há registo nem conta.' }
				]
			},
			{
				title: 'A tua primeira semana',
				items: [
					{
						q: 'O que é a prontidão de treino?',
						a: 'Uma pontuação diária que junta a tua carga de treino recente, o sono, a VFC e a frequência cardíaca em repouso para mostrar quão preparado estás para treinar.'
					},
					{
						q: 'O que é o equilíbrio de treino?',
						a: 'Mostra como a tua carga de treino recente se compara com a carga a que o teu corpo se adaptou, para veres quando estás numa zona produtiva ou a puxar de mais.'
					},
					{
						q: 'A eassy aumenta os pesos automaticamente?',
						a: 'A Progressão Inteligente pode sugerir pequenos aumentos de peso ou repetições com base nos teus treinos anteriores. O controlo é sempre teu.'
					},
					{
						q: 'Posso usar os meus próprios planos de treino?',
						a: 'Sim. Cria os teus modelos, edita exercícios, séries e repetições, monta superséries e reutiliza-os sempre que treinas.'
					}
				]
			},
			{
				title: 'Os teus dados',
				items: [
					{
						q: 'A eassy funciona com o Apple Health?',
						a: 'Sim. A eassy pode importar treinos e usar os dados de saúde que autorizares em funcionalidades como a prontidão, os gráficos de frequência cardíaca e o equilíbrio de treino.'
					},
					{
						q: 'Onde ficam guardados os meus dados?',
						a: 'Os teus dados de treino e de saúde ficam no teu dispositivo. A eassy não precisa de armazenamento na nuvem nem de conta para funcionar.'
					}
				]
			}
		],
		more: 'Mais alguma dúvida? <a href="{support}">Visita o suporte</a>.'
	},

	cta: {
		/** The giant link to the App Store: at rest, then on hover. */
		big: ['Experimenta a eassy', 'É grátis'],
		title: ['Menos app.', 'Mais treino.'],
		lead: 'Grátis na App Store para iPhone e Apple Watch.',
		meta: 'Sem conta. Os teus dados ficam no teu iPhone.'
	}
};
