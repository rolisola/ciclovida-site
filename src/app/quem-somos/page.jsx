import Image from 'next/image';
import { TbBrandWhatsapp } from 'react-icons/tb';
import TeamDeck from '../../components/teamdeck/teamdeck';
import Roots from '../../components/roots/roots';
import { EQUIPE } from '../../data/equipe';
import { whatsappLink } from '../../data/site';
import fotoEquipe from '../../assets/img/team-sunset.jpg';
import fotoEduFora from '../../assets/img/edu-outdoor.jpg';
import './quemsomos.css';

export const metadata = {
	title: 'Quem somos',
	description:
		'Conheça a equipe de cooperados e o manifesto da Ciclo Vida, movimento de regeneração sobre duas rodas em Rio Claro/SP.',
};

export default function QuemSomosPage() {
	return (
		<>
			<section className="pagina-topo" aria-labelledby="quem-titulo">
				<div className="conteudo pagina-topo__grade">
					<div>
						<h1 id="quem-titulo">Um movimento de regeneração, sobre duas rodas.</h1>
						<p className="pagina-topo__lead">
							A Ciclo Vida existe desde 2022 em Rio Claro para fazer o que o poder público ainda não entrega: coletar e
							compostar os resíduos orgânicos da cidade. Hoje somos uma equipe de cooperados que pedala, composta e ensina.
						</p>
					</div>
					<Image
						className="pagina-topo__foto"
						src={fotoEquipe}
						alt="Equipe da Ciclo Vida abraçada no pátio de compostagem ao pôr do sol"
						preload
						sizes="(max-width: 900px) 100vw, 420px"
					/>
				</div>
			</section>

			<section className="historia" aria-labelledby="historia-titulo">
				<div className="conteudo historia__grade">
					<h2 id="historia-titulo" className="titulo-secao">Mais que uma empresa de compostagem</h2>
					<div className="historia__texto">
						<p>
							Rio Claro é uma cidade que nasceu e cresceu sobre duas rodas, e a Ciclo Vida pedala junto: buscamos o
							resíduo orgânico das casas de bicicleta, levamos para o pátio de compostagem e devolvemos adubo para quem
							separou.
						</p>
						<p>
							O ciclo cresceu. Hoje atendemos casas, condomínios e empresas de Rio Claro e região, de apartamentos à Colônia
							Fazendinha, no Horto, e à indústria da Tate & Lyle, em Limeira. E levamos educação ambiental para
							escolas, universidades e empresas, com parceiros como a UNESP, a Cooperviva e o Programa Araucária.
						</p>
						<p>
							Uma curiosidade: 73% de quem assina a nossa coleta são mulheres.
						</p>
					</div>
				</div>
			</section>

			<section className="equipe" aria-labelledby="equipe-titulo">
				<div className="conteudo">
					<h2 id="equipe-titulo" className="titulo-secao">A equipe</h2>
					<p className="intro-secao">Clique no cartão para conhecer quem pedala, composta e conta essa história.</p>
					<TeamDeck pessoas={EQUIPE} />
				</div>
			</section>

			<section id="manifesto" className="manifesto-completo" aria-labelledby="manifesto-completo-titulo">
				<div className="manifesto-completo__raizes">
					<Roots />
				</div>
				<div className="conteudo manifesto-completo__grade">
					<h2 id="manifesto-completo-titulo" className="titulo-secao">Por que pagar pela coleta se já pago impostos?</h2>
					<div className="manifesto-completo__texto">
						<p>
							A Ciclo Vida é um manifesto de impacto coletivo e cidadania. Nasceu para fazer o que o poder público ainda
							não consegue entregar.
						</p>
						<p>
							Quando você assina o nosso serviço, não está apenas contratando alguém para buscar o seu balde. Está
							financiando a infraestrutura que a prefeitura ainda não tem: a logística limpa, a higienização dos baldes, a
							remuneração justa dos coletores e demais colaboradores e o processo técnico de transformação do resíduo em
							adubo.
						</p>
						<p>
							Cada morador de Rio Claro que entra para a Ciclo Vida ajuda a criar um banco de dados vivo. Estamos provando,
							mês a mês, quantas toneladas de resíduos orgânicos podem deixar de ir para o aterro, e que a população quer,
							sabe separar e apoia a causa.
						</p>
						<p className="manifesto-completo__destaque">
							O serviço pago de hoje é adubo para uma política pública amanhã.
						</p>
						<p>
							Quanto maior for a nossa comunidade, maior será a nossa força para a universalização da compostagem para toda
							a sociedade rio-clarense. Apoie o agora para transformar o amanhã.
						</p>
					</div>
				</div>
			</section>

			<section className="chamada" aria-labelledby="chamada-titulo">
				<div className="conteudo chamada__grade">
					<Image
						src={fotoEduFora}
						alt="Integrante da Ciclo Vida falando para um grupo ao ar livre"
						sizes="(max-width: 900px) 100vw, 360px"
					/>
					<div>
						<h2 id="chamada-titulo" className="titulo-secao">Quer a Ciclo Vida por perto?</h2>
						<p className="intro-secao">
							Na sua casa, no seu condomínio, na sua empresa ou na escola dos seus filhos. A conversa começa no WhatsApp.
						</p>
						<a
							className="botao botao--principal chamada__botao"
							href={whatsappLink('Olá, Ciclo Vida! Conheci a equipe pelo site e quero conversar.')}
							target="_blank"
							rel="noreferrer"
						>
							<TbBrandWhatsapp />
							Chamar no WhatsApp
						</a>
					</div>
				</div>
			</section>
		</>
	);
}
