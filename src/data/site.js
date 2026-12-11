// Conteúdo do site. Tudo aqui vem do Instagram (@ciclovida_rc) e do Linktree da Ciclo Vida.

import fotoBaldinhos from '../assets/img/buckets.jpg';
import fotoBike from '../assets/img/bike-rider.jpg';
import fotoLeira from '../assets/img/leira.jpg';
import fotoComposto from '../assets/img/compost-hand.jpg';
import fotoTriciclo from '../assets/img/bike-buckets.jpg';

export const CONTATO = {
	whatsappNumero: '5519971558688',
	whatsappExibicao: '(19) 97155-8688',
	email: 'ciclovida_rioclaro@gmail.com',
	instagram: 'https://www.instagram.com/ciclovida_rc/',
	instagramUser: '@ciclovida_rc',
	linktree: 'https://linktr.ee/ciclovidarioclaro',
	cidade: 'Rio Claro/SP',
};

export const whatsappLink = (mensagem = '') =>
	`https://wa.me/${CONTATO.whatsappNumero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`;

export const ETAPAS_DO_CICLO = [
	{
		id: 'separa',
		titulo: 'Você separa',
		texto:
			'Os restos de comida vão para o baldinho, forrado com o saco compostável da Oeko. O balde ocupa o espaço de uma lixeira e veda o cheiro.',
		foto: fotoBaldinhos,
		alt: 'Baldinhos brancos da Ciclo Vida enfileirados',
		icone: 'balde',
	},
	{
		id: 'coleta',
		titulo: 'A gente busca de bike',
		texto:
			'A coleta é feita de bicicleta pelas ruas de Rio Claro, uma cidade que cresceu sobre duas rodas. Só em 2025 foram mais de 4.560 coletas e 4.572 km pedalados.',
		foto: fotoBike,
		alt: 'Coletor da Ciclo Vida acenando em cima do triciclo de coleta',
		icone: 'bike',
	},
	{
		id: 'patio',
		titulo: 'O pátio transforma',
		texto:
			'No pátio de compostagem, o resíduo vira leira. Com tempo, ar e microrganismos trabalhando, casca e sobra de comida se decompõem.',
		foto: fotoLeira,
		alt: 'Leira de compostagem com a placa "Leira 3" no pátio',
		icone: 'pa',
	},
	{
		id: 'adubo',
		titulo: 'Vira adubo',
		texto:
			'O que era resíduo vira composto orgânico de excelente qualidade. Em 2025 foram mais de 7 toneladas produzidas.',
		foto: fotoComposto,
		alt: 'Mão segurando composto orgânico escuro e soltinho',
		icone: 'broto',
	},
	{
		id: 'volta',
		titulo: 'Volta para a terra',
		texto:
			'Quem assina recebe 1 kg de adubo por mês para as plantas, e o baldinho volta higienizado. O que saiu da cozinha volta como nutriente, e o ciclo recomeça.',
		foto: fotoTriciclo,
		alt: 'Triciclo de coleta carregado de baldes estacionado na grama',
		icone: 'ciclo',
	},
];

export const SERVICOS = [
	{
		id: 'casa',
		icone: 'casa',
		titulo: 'Coleta em casa',
		texto:
			'Para quem tem quintal e para quem mora em apartamento. Você recebe o baldinho e o saco compostável, a gente coleta de bike e todo mês você ganha 1 kg de adubo.',
		mensagem: 'Olá, Ciclo Vida! Quero saber como funciona a coleta de resíduos orgânicos na minha casa.',
		acao: 'Quero o baldinho',
	},
	{
		id: 'empresas',
		icone: 'empresa',
		titulo: 'Empresas e condomínios',
		texto:
			'Planos para pequeno, médio e grande porte, para tirar os orgânicos do aterro e fortalecer a estratégia ESG. Desde outubro de 2025 cuidamos dos resíduos do refeitório e do bagaço de laranja da Tate & Lyle, em Limeira.',
		mensagem: 'Olá, Ciclo Vida! Quero conhecer os planos de compostagem para empresa ou condomínio.',
		acao: 'Pedir um plano',
	},
	{
		id: 'educacao',
		icone: 'escola',
		titulo: 'Educação ambiental',
		texto:
			'Palestras, oficinas e cursos em escolas, universidades e empresas, incluindo formação de professores. Também dá para destinar parte do IPTU, ISSQN ou ITBI para projetos nas escolas de Rio Claro.',
		mensagem: 'Olá, Ciclo Vida! Quero levar educação ambiental para a minha escola ou empresa.',
		acao: 'Agendar uma conversa',
	},
	{
		id: 'lojinha',
		icone: 'loja',
		titulo: 'Lojinha',
		texto: 'Composto orgânico e serragem produzidos no nosso pátio, para horta, jardim e composteira caseira.',
		mensagem: 'Olá, Ciclo Vida! Quero comprar composto orgânico ou serragem na lojinha.',
		acao: 'Comprar composto',
	},
];

// Compostômetro publicado em outubro de 2026 e Relatório de Impacto Positivo 2025.
export const COMPOSTOMETRO = {
	totalKg: 74418,
	atualizadoEm: 'outubro de 2026',
	desde: 2022,
};

export const RELATORIO_2025 = [
	{ rotulo: 'Coletas feitas de bicicleta', valor: 4560, unidade: '' },
	{ rotulo: 'Quilômetros pedalados', valor: 4572, unidade: 'km' },
	{ rotulo: 'Resíduos orgânicos compostados', valor: 22, unidade: 't' },
	{ rotulo: 'Composto orgânico produzido', valor: 7, unidade: 't' },
	{ rotulo: 'Gás carbônico equivalente evitado', valor: 17, unidade: 't' },
];

// Proporções medidas pela própria Ciclo Vida em 2025: 22 t compostadas
// geraram cerca de 7 t de composto e evitaram cerca de 17 t de CO₂ equivalente.
export const CALCULADORA = {
	kgOrganicoPorPessoaDia: 0.5,
	compostoPorKg: 7 / 22,
	co2PorKg: 17 / 22,
	aduboPorMesKg: 1,
};

export const ITENS_BALDINHO = [
	{ id: 'banana', nome: 'Casca de banana', emoji: '🍌', pode: true, porque: 'Cascas de frutas são o básico da compostagem.' },
	{ id: 'cafe', nome: 'Borra de café com filtro de papel', emoji: '☕', pode: true, porque: 'A borra e o filtro de papel viram adubo juntos.' },
	{ id: 'sacola', nome: 'Sacola plástica comum', emoji: '🛍️', pode: false, porque: 'Plástico atrapalha a coleta e contamina o adubo. Use o saco compostável.' },
	{ id: 'ovo', nome: 'Casca de ovo', emoji: '🥚', pode: true, porque: 'Ela se decompõe devagar e devolve cálcio ao solo.' },
	{ id: 'iogurte', nome: 'Pote de iogurte', emoji: '🥛', pode: false, porque: 'Embalagem vai lavada para a reciclagem seca, não para o baldinho.' },
	{ id: 'laranja', nome: 'Casca de laranja', emoji: '🍊', pode: true, porque: 'Pode sim. A gente composta até bagaço de laranja de indústria.' },
	{ id: 'oeko', nome: 'Saco compostável da Oeko', emoji: '🌱', pode: true, porque: 'Ele é feito de fontes vegetais e vira adubo junto com o resto.' },
	{ id: 'bituca', nome: 'Bituca de cigarro', emoji: '🚬', pode: false, porque: 'O filtro é de acetato e carrega resíduos tóxicos.' },
	{ id: 'verdura', nome: 'Talos e folhas de verdura', emoji: '🥬', pode: true, porque: 'Restos de verduras e legumes, crus, vão direto para o baldinho.' },
	{ id: 'lata', nome: 'Lata de alumínio', emoji: '🥫', pode: false, porque: 'Metal vai para a reciclagem seca.' },
	{ id: 'flores', nome: 'Flores murchas', emoji: '🥀', pode: true, porque: 'Flores e folhas são matéria orgânica e compostam bem.' },
	{ id: 'pilha', nome: 'Pilha', emoji: '🔋', pode: false, porque: 'Pilhas têm metais pesados e vão para pontos de coleta específicos.' },
	{ id: 'legumes', nome: 'Cascas de legumes', emoji: '🥕', pode: true, porque: 'Cascas de cenoura, batata, abóbora: tudo vira adubo.' },
	{ id: 'fralda', nome: 'Fralda descartável', emoji: '🧷', pode: false, porque: 'Tem plástico e gel absorvente, que não se decompõem.' },
];

export const PARCEIROS = [
	{ nome: 'UNESP Rio Claro', detalhe: 'parceira do Programa Araucária, Campus Sustentável 2030' },
	{ nome: 'Tate & Lyle', detalhe: 'resíduos do refeitório e bagaço de laranja, em Limeira' },
	{ nome: 'Cooperviva', detalhe: 'educação ambiental e formação de professores' },
	{ nome: 'Oeko Bioplásticos', detalhe: 'sacos compostáveis do baldinho' },
	{ nome: 'Studio PersoNow', detalhe: 'mais de 90 kg compostados desde novembro de 2025' },
	{ nome: 'Colônia Fazendinha, no Horto', detalhe: 'mais de 300 kg compostados em quatro meses' },
	{ nome: 'Caprem Construtora', detalhe: 'conversa com mais de 40 colaboradores' },
	{ nome: 'E.M. Prof. Sylvio de Araújo', detalhe: 'curso de educação ambiental para professores' },
];

export const NA_MIDIA = [
	{
		titulo: 'TV Unesp: Araucária Campus Sustentável 2030, com a Ciclo Vida como parceira',
		veiculo: 'TV Unesp',
		url: 'https://www.instagram.com/reel/C_S-uG_RLCG/',
	},
	{
		titulo: 'Verde em Pauta: um novo olhar para a gestão de resíduos orgânicos',
		veiculo: 'YouTube',
		url: 'https://www.youtube.com/watch?v=c3fuXEt_qAc&list=PL_K-QG_lbEczQ4pGZ1i_puUmI8iqf986i',
	},
	{
		titulo: 'Podcast #57: Compostagem, do bolso à sustentabilidade, com Bruno Garcia',
		veiculo: 'Podcast',
		url: 'https://linktr.ee/ciclovidarioclaro',
	},
	{
		titulo: 'Verde em Pauta Podcast: Bruno Oliveira e Ciclo Vida, a compostagem dos resíduos orgânicos',
		veiculo: 'Podcast',
		url: 'https://linktr.ee/ciclovidarioclaro',
	},
];
