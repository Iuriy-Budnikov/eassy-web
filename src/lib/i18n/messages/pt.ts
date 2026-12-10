import type { Messages } from './en';
import home from './parts/pt-home';

/** The site's copy in European Portuguese (pt-PT), translated from en.ts (docs/translation.md). */
const pt: Messages = {
	home,
	common: {
		download: 'Descarregar',
		home: 'Início',
		footer: {
			label: 'Rodapé',
			tools: 'Calculadoras',
			privacy: 'Privacidade',
			terms: 'Termos',
			support: 'Suporte',
			cookies: 'Cookies'
		},
		switcher: {
			label: 'Idioma',
			current: 'Português'
		},
		cookie: {
			text: 'Usamos cookies de análise para perceber como o site é usado. Nada é recolhido até aceitares. Consulta a nossa <a href="{privacy}">Política de Privacidade</a>.',
			decline: 'Recusar',
			accept: 'Aceitar'
		},
		badge: { kicker: 'Descarregar na', wordmark: 'App Store' },
		breadcrumb: 'Navegação estrutural',
		close: {
			title: 'Regista cada série no pulso.',
			lead: 'A eassy é uma app de treino de força gratuita para iPhone e Apple Watch.',
			meta: 'Sem conta. Os teus dados ficam no teu iPhone.'
		},
		units: 'Unidades',
		questions: 'Perguntas? Respostas.'
	},

	tools: {
		crumb: 'Calculadoras',
		title: 'Calculadoras de treino de força grátis — eassy',
		description:
			'Calculadoras grátis para quem faz treino de força: estima o teu 1RM, planeia as cargas de treino e vê que discos pôr na barra. Sem registo.',
		heading: 'Calculadoras para o ginásio.',
		intro: 'Calculadoras grátis para planear o teu treino. Sem registo e sem nada para instalar.',
		byLift: '{tool} por exercício',
		oneRepMax: {
			name: 'Calculadora de 1RM',
			summary: 'Estima o teu 1RM a partir de qualquer série de 1 a 12 repetições.'
		},
		plates: {
			name: 'Calculadora de discos',
			summary: 'Vê que discos pôr de cada lado da barra, em kg ou lb.'
		},
		warmUp: {
			name: 'Calculadora de aquecimento',
			summary:
				'Séries de aquecimento para qualquer carga de trabalho, arredondadas aos discos que tens.'
		},
		rpe: {
			name: 'Tabela RPE',
			summary:
				'A percentagem do teu 1RM para 1 a 12 repetições com RPE 6 a 10, ou logo as cargas.'
		}
	},

	oneRepMax: {
		title: 'Calculadora RM (1RM) — grátis, kg e lb — eassy',
		description:
			'Calcula a tua repetição máxima (RM) a partir de qualquer série de 1 a 12 repetições, com a fórmula de Epley comparada com Brzycki e Lombardi. Em kg e lb.',
		ldDescription:
			'Estima a tua repetição máxima (1RM) a partir do peso e das repetições de qualquer série, com as fórmulas de Epley, Brzycki e Lombardi.',
		name: 'Calculadora de 1RM',
		claim: ['Conhece o teu máximo.', 'Sem o testar.'],
		lead: 'Introduz uma série dura. Fica a saber <strong>o máximo que conseguirias levantar numa só repetição</strong>, sem ajudante e sem dia de testes.',
		percent: {
			title: ['Cada percentagem.', 'Numa só tabela.'],
			intro:
				'A maioria dos programas define as cargas como percentagem do 1RM. Aqui tens cada uma, calculada a partir do teu e arredondada ao que podes pôr na barra.'
		},
		formulas: {
			title: 'Uma série. Três fórmulas.',
			intro:
				'Cada fórmula transforma uma série numa estimativa de forma um pouco diferente. Com uma só repetição, todas devolvem o próprio peso; a diferença entre elas cresce a cada repetição a mais.',
			used: 'Usada acima',
			compare: 'Para comparação',
			epley: {
				expression: 'peso × (1 + repetições ÷ 30)',
				note: 'A mais usada, e a que a eassy usa na app.'
			},
			brzycki: {
				expression: 'peso × 36 ÷ (37 − repetições)',
				note: 'Dá valores mais baixos do que a de Epley abaixo das 10 repetições e coincide com ela nas 10.'
			},
			lombardi: {
				expression: 'peso × repetições^0,10',
				note: 'Uma curva de potência que sobe depressa nas primeiras repetições e depois estabiliza.'
			}
		},
		questions: [
			{
				q: 'Quão fiável é um 1RM estimado?',
				a: 'A partir de uma série dura de 2 a 6 repetições, a estimativa costuma ficar a poucos por cento do que conseguirias levantar de facto. Fica menos fiável à medida que as repetições sobem e parte do princípio de que a série foi levada perto da falha: se ainda tinhas muitas repetições para dar, o valor sai baixo.'
			},
			{
				q: 'Porquê só até {max} repetições?',
				a: 'As fórmulas foram ajustadas a séries pesadas, de poucas repetições. A partir de 10 a 12 repetições, a resistência muscular pesa mais do que a força e as fórmulas afastam-se depressa umas das outras, por isso esta calculadora fica pelas {max}.'
			},
			{
				q: 'Que fórmula devo usar?',
				a: 'Escolhe uma e mantém-na: uma estimativa consistente acompanha melhor o teu progresso do que andar a trocar. A de Epley é a mais comum, e é a que a eassy usa na app.'
			},
			{
				q: 'Como uso o meu 1RM para escolher as cargas de trabalho?',
				a: 'A maioria dos programas define as cargas como percentagem do 1RM: cerca de 85% para séries de 5, cerca de 75% para séries de 8 e cerca de 65% para séries de 12. A tabela acima calcula cada carga a partir do teu máximo.'
			},
			{
				q: 'Vale a pena testar o 1RM a sério?',
				a: 'Podes, com alguém a ajudar e um bom aquecimento, mas custa a recuperar e o risco de lesão é maior. Para a maioria, basta voltar a estimá-lo a partir de uma série dura a cada poucas semanas.'
			}
		],
		app: {
			title: ['O teu máximo, sempre atual.', 'A cada série que registas.'],
			text: '<strong>A eassy calcula um máximo estimado para cada exercício</strong> a partir da tua melhor série registada, com a mesma fórmula de Epley, no iPhone e no Apple Watch. Depois, a Progressão Inteligente sugere o próximo peso a tentar.'
		},
		calc: {
			yourSet: 'A tua série',
			weight: 'Peso',
			less: 'Menos peso',
			more: 'Mais peso',
			reps: 'Repetições',
			estimated: '1RM estimado',
			from: 'A partir de {weight} × {reps}, com a fórmula de Epley.',
			enter: 'Introduz o peso que levantaste.'
		},
		repsWord: { one: 'repetição', other: 'repetições' },
		table: {
			caption: 'Cargas de treino por percentagem do 1RM',
			percent: '% do 1RM',
			weight: 'Peso',
			reps: 'Repetições (aprox.)'
		},
		toPlates:
			'Para pôr qualquer uma destas cargas na barra, usa a <a href="{href}">calculadora de discos</a>: mostra os discos para cada lado.',
		toWarmUp:
			'As séries de aquecimento até à tua carga de trabalho estão na <a href="{href}">calculadora de aquecimento</a>.',
		toRpe:
			'Treinas por RPE? A <a href="{href}">tabela RPE</a> converte o teu 1RM numa carga para qualquer número de repetições e RPE.',
		byLift: 'Por exercício',
		allLifts: 'Todos os exercícios',
		variant: {
			more: 'A <a href="{href}">calculadora de 1RM</a> explica como se calcula a estimativa e como varia de fórmula para fórmula.'
		}
	},

	lifts: {
		bench: {
			name: 'Supino',
			short: 'Supino',
			title: 'Calculadora RM de supino (1RM) — kg e lb — eassy',
			description:
				'Estima o teu 1RM no supino a partir de qualquer série de 1 a 12 repetições e vê as cargas de treino de 50% a 100% desse valor. Em kg e lb.',
			calculator: 'Calculadora de 1RM de supino',
			claim: ['O teu máximo no supino.', 'Sem ninguém a ajudar.'],
			lead: 'Introduz uma série dura de supino. Fica com o teu 1RM estimado e com o peso para cada percentagem com que treinas.',
			percent: {
				title: ['As tuas cargas no supino.', 'Todas as percentagens.'],
				intro:
					'A maioria dos programas define as cargas como percentagem do 1RM. Aqui tens cada uma, calculada a partir do teu máximo no supino e arredondada ao que podes pôr na barra.'
			},
			testing: {
				title: 'Testar o máximo real no supino.',
				intro: 'Se queres mesmo ir ao máximo, prepara tudo para que uma repetição falhada não custe nada.',
				steps: [
					'Faz o supino com alguém a ajudar, ou com as barras de segurança um pouco abaixo da altura do peito em baixo.',
					'Aquece em quatro ou cinco séries, baixando as repetições à medida que o peso sobe: cerca de 50%, 70%, 80% e 90% do máximo que esperas.',
					'Toca no peito em todas as repetições e empurra sem ressalto. Uma repetição com ressalto dá um valor inflacionado.',
					'Descansa 3 a 5 minutos entre repetições únicas pesadas e dá o dia por terminado quando uma repetição começar a sair lenta.'
				]
			},
			questions: [
				{
					q: 'O meu 1RM no supino é bom?',
					a: 'Depende do teu peso corporal, do sexo e de há quanto tempo treinas, por isso não há um número que sirva para todos. Compara antes o teu máximo no supino com o de há uns meses: uma subida constante é sinal de que o treino está a resultar.'
				},
				{
					q: 'Que percentagem do 1RM devo usar no supino em 5×5?',
					a: 'Cerca de 75 a 80% para a maioria; a tabela acima mostra o peso. Se a última série custar a sair, tira 5% da próxima vez.'
				},
				{
					q: 'As repetições com pausa mudam a estimativa?',
					a: 'Um pouco: as repetições com pausa dão valores mais baixos do que as feitas sem pausa. Estima a partir de repetições feitas como costumas treinar e faz sempre da mesma forma.'
				},
				{
					q: 'De quanto em quanto tempo devo voltar a estimar o meu máximo no supino?',
					a: 'A cada quatro a seis semanas, ou no fim de um bloco de treino. Usa uma série dura de 3 a 5 repetições com boa técnica, e não uma em que a técnica se desfez.'
				}
			]
		},
		squat: {
			name: 'Agachamento',
			short: 'Agachamento',
			title: 'Calculadora RM de agachamento (1RM) — kg e lb — eassy',
			description:
				'Estima o teu 1RM no agachamento a partir de qualquer série de 1 a 12 repetições e vê as cargas de treino de 50% a 100% desse valor. Em kg e lb.',
			calculator: 'Calculadora de 1RM de agachamento',
			claim: ['O teu máximo no agachamento.', 'Sem ir ao limite.'],
			lead: 'Introduz uma série dura de agachamento. Fica com o teu 1RM estimado e com o peso para cada percentagem com que treinas.',
			percent: {
				title: ['As tuas cargas no agachamento.', 'Todas as percentagens.'],
				intro:
					'A maioria dos programas define as cargas como percentagem do 1RM. Aqui tens cada uma, calculada a partir do teu máximo no agachamento e arredondada ao que podes pôr na barra.'
			},
			testing: {
				title: 'Testar o máximo real no agachamento.',
				intro: 'Se queres mesmo ir ao máximo, prepara tudo para que uma repetição falhada não custe nada.',
				steps: [
					'Faz o agachamento dentro de um rack, com as barras de segurança um pouco abaixo do ponto mais baixo da descida.',
					'Aquece em quatro ou cinco séries, baixando as repetições à medida que o peso sobe: cerca de 50%, 70%, 80% e 90% do máximo que esperas.',
					'Desce à mesma profundidade em todas as repetições, aquecimento incluído. Uma repetição sem profundidade não conta como máximo.',
					'Descansa 3 a 5 minutos entre repetições únicas pesadas e dá o dia por terminado quando uma repetição começar a sair lenta.'
				]
			},
			questions: [
				{
					q: 'O meu 1RM no agachamento é bom?',
					a: 'Depende do teu peso corporal, do sexo e de há quanto tempo treinas, por isso não há um número que sirva para todos. Compara antes o teu máximo no agachamento com o de há uns meses: uma subida constante é sinal de que o treino está a resultar.'
				},
				{
					q: 'A profundidade do agachamento muda a estimativa?',
					a: 'Sim. Num meio agachamento levantas mais peso do que num completo, por isso estima a partir de séries à profundidade com que costumas treinar, senão o número não bate certo com as tuas cargas de trabalho.'
				},
				{
					q: 'Barra alta ou barra baixa?',
					a: 'A maioria agacha um pouco mais com barra baixa. Se treinas as duas, mantém uma estimativa separada para cada uma.'
				},
				{
					q: 'De quanto em quanto tempo devo voltar a estimar o meu máximo no agachamento?',
					a: 'A cada quatro a seis semanas, ou no fim de um bloco de treino. Usa uma série dura de 3 a 5 repetições com profundidade completa.'
				}
			]
		},
		deadlift: {
			name: 'Peso morto',
			short: 'Peso morto',
			title: 'Calculadora RM de peso morto (1RM) — kg e lb — eassy',
			description:
				'Estima o teu 1RM no peso morto a partir de qualquer série de 1 a 12 repetições e vê as cargas de treino de 50% a 100% desse valor. Em kg e lb.',
			calculator: 'Calculadora de 1RM de peso morto',
			claim: ['O teu máximo no peso morto.', 'Sem arriscar a lombar.'],
			lead: 'Introduz uma série dura de peso morto. Fica com o teu 1RM estimado e com o peso para cada percentagem com que treinas.',
			percent: {
				title: ['As tuas cargas no peso morto.', 'Todas as percentagens.'],
				intro:
					'A maioria dos programas define as cargas como percentagem do 1RM. Aqui tens cada uma, calculada a partir do teu máximo no peso morto e arredondada ao que podes pôr na barra.'
			},
			testing: {
				title: 'Testar o máximo real no peso morto.',
				intro: 'Se queres mesmo ir ao máximo, cada repetição tem de ser uma que conseguirias repetir.',
				steps: [
					'Puxa do chão com discos de tamanho normal, para a barra partir da altura padrão.',
					'Aquece em quatro ou cinco séries, baixando as repetições à medida que o peso sobe: cerca de 50%, 70%, 80% e 90% do máximo que esperas.',
					'Volta a assentar a barra no fundo de cada repetição. As repetições seguidas, a ressaltar no chão, dão um valor inflacionado.',
					'Termina a tentativa assim que as costas arredondarem. Um máximo em que a postura se desfaz não serve de base ao treino.'
				]
			},
			questions: [
				{
					q: 'O meu 1RM no peso morto é bom?',
					a: 'Depende do teu peso corporal, do sexo e de há quanto tempo treinas, por isso não há um número que sirva para todos. Compara antes o teu máximo no peso morto com o de há uns meses: uma subida constante é sinal de que o treino está a resultar.'
				},
				{
					q: 'A partir de quantas repetições devo estimar?',
					a: 'Três a cinco. No peso morto, a pega e a lombar cansam-se depressa, por isso uma série de 10 costuma dar um valor abaixo da tua força real.'
				},
				{
					q: 'As fitas mudam o meu máximo?',
					a: 'Podem: com fitas, a pega deixa de contar, por isso um máximo com fitas costuma dar mais alto. Estima a partir de séries feitas como farias o teste.'
				},
				{
					q: 'Sumo ou convencional?',
					a: 'A maioria é mais forte numa do que na outra. Se treinas as duas, mantém uma estimativa separada para cada uma.'
				}
			]
		}
	},

	plates: {
		title: 'Calculadora de discos para a barra — kg e lb — eassy',
		description:
			'Indica o peso que queres e vê que discos pôr de cada lado da barra. Escolhe a barra e os discos do teu ginásio. Em kg e lb.',
		ldDescription:
			'Calcula que discos pôr de cada lado de uma barra para qualquer peso, em kg ou lb, para a tua barra e os discos que tens.',
		eyebrow: 'Calculadora de discos',
		claim: ['Qualquer peso.', 'Na barra, sem contas.'],
		lead: 'Introduz o peso que queres na barra. Vê <strong>os discos a pôr de cada lado</strong>, para a tua barra e os discos que o teu ginásio tem.',
		toOneRepMax:
			'Sabes o teu máximo? A <a href="{href}">calculadora de 1RM</a> dá-te o peso para cada percentagem.',
		toWarmUp:
			'Vais fazer uma série pesada? A <a href="{href}">calculadora de aquecimento</a> mostra-te as séries até lá.',
		loading: {
			title: ['Carrega bem.', 'Sempre.'],
			intro:
				'Alguns hábitos mantêm a barra nivelada, os discos no sítio e o peso na barra igual ao que querias levantar.',
			steps: [
				{
					title: 'Primeiro os mais pesados.',
					text: 'Mete os discos grandes encostados ao batente interior e os mais pequenos por fora. A calculadora lista-os por essa ordem.'
				},
				{
					title: 'Igual dos dois lados.',
					text: 'Carrega um lado e repete-o no outro antes de levantar. Uma barra desequilibrada inclina e roda, mesmo que a diferença seja um disco pequeno.'
				},
				{
					title: 'Presilhas em todas as séries.',
					text: 'Fixa os discos para não deslizarem pela manga da barra. As presilhas de mola quase não pesam; as de competição pesam 2,5 kg cada.'
				}
			]
		},
		questions: [
			{
				q: 'O peso-alvo inclui a barra?',
				a: 'Sim. Introduz o total que queres levantar, com a barra, e a calculadora desconta a barra antes de calcular os discos para cada lado.'
			},
			{
				q: 'Quanto pesa uma barra olímpica?',
				a: 'Uma barra olímpica normal pesa 20 kg, vendida como 45 lb nos EUA (na realidade são 44 lb). Uma barra olímpica feminina pesa 15 kg, ou 35 lb. Se a tua tiver outro valor gravado, escolhe Personalizada e introduz-o.'
			},
			{
				q: 'Quanto pesa uma barra EZ?',
				a: 'Depende do fabricante: entre cerca de 7 e 13 kg, ou de 15 a 30 lb. A calculadora assume 10 kg ou 25 lb; confirma o valor gravado na tua e usa Personalizada se for diferente.'
			},
			{
				q: 'Porque é que não carrega o peso exato?',
				a: 'Os discos vão aos pares, por isso o salto mínimo é o dobro do teu disco mais pequeno: 5 lb com discos de 2,5 lb, 2,5 kg com discos de 1,25 kg. Quando o alvo fica entre dois valores, a calculadora carrega o peso mais próximo abaixo dele e indica-te o seguinte.'
			},
			{
				q: 'Posso misturar discos em kg e em lb?',
				a: 'Podes, mas os totais deixam de ser redondos: um disco de 20 kg tem 44,1 lb e um de 45 lb tem 20,4 kg. A calculadora trabalha com uma unidade de cada vez, por isso escolhe aquela em que os teus discos estão marcados.'
			},
			{
				q: 'As presilhas contam para o peso?',
				a: 'As de mola são tão leves que podes ignorá-las. As de competição pesam 2,5 kg cada, por isso, se as usares, soma 5 kg à barra em Personalizada.'
			}
		],
		app: {
			title: ['O próximo peso.', 'Sugerido a cada série.'],
			text: '<strong>A Progressão Inteligente sugere o próximo peso a tentar</strong> em cada exercício, a partir das séries que registas no iPhone e no Apple Watch. Carrega, levanta, regista.'
		},
		calc: {
			label: 'Calculadora de discos',
			yourBar: 'A tua barra',
			target: 'Peso-alvo',
			less: 'Menos peso',
			more: 'Mais peso',
			bar: 'Barra',
			bars: { barbell: 'Olímpica', womens: 'Feminina', ez: 'Barra EZ', custom: 'Personalizada' },
			barWeight: 'Peso da barra',
			plates: 'Discos disponíveis',
			plateLabel: 'Discos de {weight} {unit}',
			eachSide: 'Cada lado',
			noPlates: 'Sem discos',
			tooHeavy: 'Isso ultrapassa qualquer recorde. Introduz até {max} {unit}.',
			empty: 'Introduz o peso que queres na barra.',
			barOnly: '{target} não passa do peso da barra: {bar} sem discos.',
			exact: '<strong>{total}</strong>: a barra de {bar} e {side} de cada lado.',
			short: '<strong>Faltam {short} para {target}.</strong> {total} é o mais próximo que consegues carregar com estes discos.',
			next: 'A seguir: {next}.'
		}
	},

	warmUp: {
		title: 'Calculadora de aquecimento e séries de aproximação — kg e lb — eassy',
		description:
			'Introduz a tua carga de trabalho e vê as séries de aquecimento desde a barra vazia, arredondadas aos teus discos e com o que pôr de cada lado. Em kg e lb.',
		ldDescription:
			'Calcula as séries de aquecimento para qualquer carga de trabalho, desde a barra vazia e arredondadas aos teus discos, em kg ou lb.',
		eyebrow: 'Calculadora de aquecimento',
		claim: ['Da barra vazia', 'à tua carga de trabalho.'],
		lead: 'Introduz o peso das tuas séries de trabalho. Vê as <strong>séries de aquecimento para lá chegar</strong>, desde a barra vazia e sempre com pesos que podes pôr na barra com os teus discos.',
		toOneRepMax:
			'Treinas com percentagens? A <a href="{href}">calculadora de 1RM</a> dá-te o peso para cada uma.',
		why: {
			title: ['Aquece no próprio exercício.', 'Não só na passadeira.'],
			intro:
				'Algumas séries do próprio exercício, cada uma mais pesada e mais curta do que a anterior, levam-te à primeira série de trabalho com a técnica no ponto e as forças intactas.',
			steps: [
				{
					title: 'Começa com a barra vazia.',
					text: 'Duas séries fáceis só com a barra afinam o movimento e aquecem as articulações em toda a amplitude.'
				},
				{
					title: 'Mais peso, menos repetições.',
					text: 'A cada passo, o peso sobe e as repetições descem: habituas-te à carga sem gastar a energia de que vais precisar a seguir.'
				},
				{
					title: 'Descanso curto, depois a sério.',
					text: 'Entre as séries de aquecimento chega cerca de um minuto. Antes da primeira série de trabalho, descansa o tempo do costume.'
				}
			]
		},
		questions: [
			{
				q: 'Quantas séries de aquecimento devo fazer?',
				a: 'Para a maioria, três a cinco. A calculadora começa com duas séries só com a barra e acrescenta até três, a 40, 60 e 80% da tua carga de trabalho. Com cargas leves saem menos, porque alguns passos dariam o mesmo peso.'
			},
			{
				q: 'As séries de aquecimento contam para o volume de treino?',
				a: 'Normalmente, não. São leves e curtas o suficiente para não te cansarem, por isso a maioria conta só as séries de trabalho.'
			},
			{
				q: 'Porque é que não são exatamente 40, 60 e 80%?',
				a: 'Cada peso é arredondado ao mais próximo que consegues montar com a tua barra e os teus discos. A calculadora usa os discos que escolheste na calculadora de discos: se te faltar um, as séries mudam.'
			},
			{
				q: 'Tenho de aquecer antes de cada exercício?',
				a: 'Faz o aquecimento completo antes do primeiro exercício pesado do treino e antes de qualquer exercício para outros músculos. Se os músculos já estiverem quentes, costumam bastar uma ou duas séries perto dos 60 e 80%.'
			},
			{
				q: 'E se a minha carga de trabalho for pouco mais do que o peso da barra?',
				a: 'Então a barra é o teu aquecimento. Faz uma ou duas séries com ela e começa.'
			}
		],
		app: {
			title: ['Regista o aquecimento.', 'Só contam as séries de trabalho.'],
			text: '<strong>Marca uma série como aquecimento na eassy</strong>, no iPhone ou no Apple Watch, e essa série não entra nas contas do teu volume de treino nem da tua recuperação.'
		},
		calc: {
			label: 'Calculadora de aquecimento',
			yourLift: 'O teu exercício',
			working: 'Carga de trabalho',
			less: 'Menos peso',
			more: 'Mais peso',
			platesNote: 'Os discos são os que escolheste na <a href="{href}">calculadora de discos</a>.',
			ramp: 'Séries de aquecimento',
			weight: 'Peso',
			reps: 'Repetições',
			eachSide: 'Cada lado',
			emptyBar: 'Barra vazia',
			workSets: 'Séries de trabalho',
			barOnly: 'Sem discos',
			openPlates: 'Discos para {weight} na calculadora de discos',
			empty: 'Introduz o peso das tuas séries de trabalho.',
			tooHeavy: 'Isso ultrapassa qualquer recorde. Introduz até {max} {unit}.',
			atBar: '{working} não passa do peso da barra. Faz uma ou duas séries com a barra vazia e começa.',
			short: '<strong>Faltam {short} para {working}.</strong> {total} é o mais próximo que consegues carregar com os teus discos, por isso o aquecimento sobe até esse peso.',
			howTo: 'Descansa cerca de um minuto entre as séries de aquecimento. Escolhe uma série para veres os discos na calculadora de discos.'
		}
	},

	rpe: {
		title: 'Tabela RPE e RIR: % do 1RM de 1 a 12 repetições — eassy',
		description:
			'Tabela RPE e RIR de 1 a 12 repetições: a percentagem do teu 1RM pela fórmula de Epley. Introduz o teu 1RM e vê as cargas em kg ou lb.',
		ldDescription:
			'Uma tabela RPE e RIR que converte repetições e reserva em percentagem do teu 1RM e, com o teu 1RM, em cargas, em kg ou lb.',
		eyebrow: 'Tabela RPE',
		claim: ['Avalia a série.', 'Encontra a carga.'],
		lead: 'Escolhe as repetições e quantas deixas em reserva. A tabela dá-te <strong>a parte do teu 1RM que essa série pede</strong> e, quando introduzes o teu 1RM, a própria carga.',
		toOneRepMax:
			'Não sabes o teu 1RM? A <a href="{href}">calculadora de 1RM</a> estima-o a partir de uma série dura e traz-te de volta com ele.',
		read: {
			title: ['Conta o que sobra.', 'Não o que sentes.'],
			intro:
				'Aqui, o RPE refere-se a uma só série e conta-se pelas repetições que ainda tinhas quando pousaste a barra. O RIR é o mesmo número contado ao contrário.',
			steps: [
				{
					tag: 'RPE',
					title: 'A reserva numa escala de 10.',
					text: 'RPE 10: não sobrava nada. 9: sobrava uma repetição; 8: duas. Meio ponto, como 8,5, quer dizer «talvez mais uma».'
				},
				{
					tag: 'RIR',
					title: 'Repetições em reserva.',
					text: 'O RIR conta essas repetições diretamente: RPE 8 é RIR 2. Cada coluna mostra os dois, por isso qualquer plano se lê na mesma tabela.'
				},
				{
					tag: 'Como ler',
					title: 'Linha, depois coluna.',
					text: 'Procura as tuas repetições à esquerda e o RPE do plano em cima. No cruzamento está a percentagem do teu 1RM a pôr na barra.'
				}
			]
		},
		source: {
			title: 'De onde vêm os números.',
			intro:
				'Cada célula soma as repetições feitas às que sobravam e passa o total pela fórmula de Epley, a mesma da calculadora de 1RM.',
			expression: '% do 1RM = 1 ÷ (1 + (reps + RIR) ÷ 30)',
			caveat:
				'Uma repetição até à falha é 100 %. A fórmula de Epley é menos rigorosa nas repetições únicas, onde dá uns pontos abaixo de outras tabelas, e onde repetições e RIR somam mais de 12. Toma essas células como ponto de partida e deixa a última palavra à barra.',
			refs: [
				'Epley B. <em>Poundage chart.</em> Boyd Epley Workout. Lincoln, NE: Body Enterprises; 1985.',
				'Helms ER, Cronin J, Storey A, Zourdos MC. <em>Application of the repetitions in reserve-based rating of perceived exertion scale for resistance training.</em> Strength and Conditioning Journal. 2016;38(4):42–49.'
			]
		},
		questions: [
			{
				q: 'O que é o RPE no treino de força?',
				a: 'Rate of Perceived Exertion, o esforço percebido: quão dura foi uma série, numa escala de 1 a 10. No treino de força mede-se pelas repetições em reserva, por isso RPE 10 é uma série até à falha e RPE 8 deixa duas repetições em reserva.'
			},
			{
				q: 'Qual é a diferença entre RPE e RIR?',
				a: 'Medem o mesmo, de lados opostos. O RIR conta as repetições que sobravam; o RPE é 10 menos esse número. RPE 7 é RIR 3.'
			},
			{
				q: 'Com que RPE devo treinar?',
				a: 'A maioria das séries de trabalho fica entre RPE 7 e 9: duras o suficiente para ganhar força, com uma ou duas repetições em reserva para manter a técnica e recuperar até ao treino seguinte. Guarda o RPE 10 para um teste de vez em quando.'
			},
			{
				q: 'Porque é que outras tabelas RPE dão números um pouco diferentes?',
				a: 'Cada tabela vem de uma fórmula ou de dados diferentes. Esta usa Epley para bater certo com a nossa calculadora de 1RM; outras, como a da Reactive Training Systems, dão uns pontos a mais nas repetições únicas. A diferença é menor do que a variação da tua força de um dia para o outro.'
			},
			{
				q: 'Como sei o meu RPE durante uma série?',
				a: 'Quando pousas a barra, pergunta a ti próprio quantas repetições limpas ainda conseguias fazer. No início é comum subestimar o que sobra, por isso convém filmar algumas séries ou levar uma até à falha de vez em quando para afinar.'
			}
		],
		app: {
			title: ['Avalia o treino.', 'A eassy escolhe a carga seguinte.'],
			text: '<strong>No fim de cada treino na eassy, indica quanto te custou</strong> na escala de esforço da Apple, de 0 a 10. É uma só nota para o treino inteiro, não para cada série, e a Progressão Inteligente tem-na em conta: depois de um dia no limite mantém a carga, depois de um fácil sobe um pouco.'
		},
		calc: {
			label: 'Tabela RPE',
			yourMax: 'O teu 1RM',
			less: 'Menos peso',
			more: 'Mais peso',
			empty: 'Introduz o teu 1RM para veres as cargas. Até lá, a tabela mostra a % do 1RM.',
			filled: 'Cargas arredondadas a {step} {unit}, um par dos discos mais pequenos.',
			tooHeavy: 'Isso ultrapassa qualquer recorde. Introduz até {max} {unit}.',
			legend: 'Repetições à esquerda, RPE e RIR em cima.',
			caption: 'Percentagem do 1RM por repetições e RPE',
			rpe: 'RPE',
			rir: 'RIR',
			openPlates: 'Discos para {weight} na calculadora de discos',
			foot: 'A <a href="{href}">calculadora de discos</a> mostra-te os discos para qualquer uma destas cargas.'
		}
	},

	appClose: {
		eyebrow: 'eassy',
		alt: 'A eassy no Apple Watch e no iPhone: a Progressão Inteligente sugere acrescentar 5 lb à remada curvada com barra porque o objetivo foi atingido da última vez.'
	}
};

export default pt;
