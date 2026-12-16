import Image from 'next/image';
import Link from 'next/link';
import { TbBrandWhatsapp } from 'react-icons/tb';
import SortingGame from '../../components/sortinggame/sortinggame';
import { ITENS_BALDINHO, whatsappLink } from '../../data/site';
import fotoBaldinhos from '../../assets/img/buckets.jpg';
import './baldinho.css';

export const metadata = {
	title: 'Guia do baldinho',
	description: 'Passo a passo, jogo interativo e lista do que pode ou não pode ir no baldinho da Ciclo Vida.',
};

const PASSOS = [
	{ titulo: 'Forre com o saco compostável', texto: 'O saco da Oeko é feito de fontes vegetais e vira adubo junto com o resto.' },
	{ titulo: 'Coloque os restos de comida', texto: 'Cascas, talos, folhas, borra de café, casca de ovo. Plástico, nunca.' },
	{ titulo: 'Mantenha tampado', texto: 'O baldinho ocupa o espaço de uma lixeira e veda o cheiro.' },
	{ titulo: 'A gente busca de bike', texto: 'O resíduo segue para o pátio de compostagem e o balde volta higienizado.' },
	{ titulo: 'Receba o seu adubo', texto: 'Todo mês, 1 kg de composto orgânico para as suas plantas.' },
];

const pode = ITENS_BALDINHO.filter((item) => item.pode);
const naoPode = ITENS_BALDINHO.filter((item) => !item.pode);

export default function BaldinhoPage() {
	return (
		<>
			<section className="pagina-topo" aria-labelledby="baldinho-titulo">
				<div className="conteudo pagina-topo__grade">
					<div>
						<h1 id="baldinho-titulo">Guia do baldinho</h1>
						<p className="pagina-topo__lead">
							Tudo o que você precisa saber para separar os resíduos orgânicos em casa, morando em casa com quintal ou em
							apartamento.
						</p>
					</div>
					<Image
						className="pagina-topo__foto"
						src={fotoBaldinhos}
						alt="Baldinhos brancos da Ciclo Vida enfileirados"
						preload
						sizes="(max-width: 900px) 100vw, 420px"
					/>
				</div>
			</section>

			<section className="passos" aria-labelledby="passos-titulo">
				<div className="conteudo">
					<h2 id="passos-titulo" className="titulo-secao">Como usar</h2>
					<ol className="passos__lista">
						{PASSOS.map(({ titulo, texto }) => (
							<li key={titulo}>
								<h3>{titulo}</h3>
								<p>{texto}</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className="secao-jogo" aria-labelledby="jogo-completo-titulo">
				<div className="conteudo secao-jogo__grade">
					<div>
						<h2 id="jogo-completo-titulo" className="titulo-secao">Pode ou não pode?</h2>
						<p className="intro-secao">São {ITENS_BALDINHO.length} itens do dia a dia. Quantos você acerta?</p>
					</div>
					<SortingGame itens={ITENS_BALDINHO} />
				</div>
			</section>

			<section className="cola" aria-labelledby="cola-titulo">
				<div className="conteudo">
					<h2 id="cola-titulo" className="titulo-secao">A cola</h2>
					<div className="cola__colunas">
						<div>
							<h3>Vai no baldinho</h3>
							<ul>
								{pode.map((item) => (
									<li key={item.id}>
										<span aria-hidden="true">{item.emoji}</span> {item.nome}
									</li>
								))}
							</ul>
						</div>
						<div>
							<h3>Fica fora do baldinho</h3>
							<ul>
								{naoPode.map((item) => (
									<li key={item.id}>
										<span aria-hidden="true">{item.emoji}</span> {item.nome}
									</li>
								))}
							</ul>
						</div>
						<aside className="cola__duvida">
							<h3>Ficou na dúvida?</h3>
							<p>
								Carne, ossos, laticínios, comida temperada: antes de colocar no baldinho, pergunte pra gente. A equipe
								responde pelo WhatsApp.
							</p>
							<a
								className="botao botao--principal"
								href={whatsappLink('Olá, Ciclo Vida! Fiquei com uma dúvida sobre o que pode ir no baldinho.')}
								target="_blank"
								rel="noreferrer"
							>
								<TbBrandWhatsapp />
								Perguntar no WhatsApp
							</a>
						</aside>
					</div>
					<p className="cola__voltar">
						<Link className="link-seta" href="/#servicos">
							Ver os planos de coleta
						</Link>
					</p>
				</div>
			</section>
		</>
	);
}
