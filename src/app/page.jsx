import Image from 'next/image';
import Link from 'next/link';
import { TbBrandWhatsapp, TbMail, TbBrandInstagram, TbExternalLink } from 'react-icons/tb';
import Roots from '../components/roots/roots';
import CycleWheel from '../components/cyclewheel/cyclewheel';
import Impacto from '../components/impacto/impacto';
import SortingGame from '../components/sortinggame/sortinggame';
import Galeria from '../components/galeria/galeria';
import WhatsappBuilder from '../components/whatsapp/whatsapp';
import Icone from '../components/icone/icone';
import { CONTATO, ITENS_BALDINHO, NA_MIDIA, PARCEIROS, SERVICOS, whatsappLink } from '../data/site';
import fotoPatio from '../assets/img/patio.jpg';
import fotoPatioLargo from '../assets/img/patio-wide.jpg';
import fotoEduFora from '../assets/img/edu-outdoor.jpg';
import fotoEduSala from '../assets/img/edu-class.jpg';
import fotoPicape from '../assets/img/truck.jpg';
import fotoBaldinhos from '../assets/img/buckets.jpg';
import fotoTriciclo from '../assets/img/bike-buckets.jpg';
import fotoEquipe from '../assets/img/team-sunset.jpg';
import './home.css';

const ITENS_DO_JOGO = ['banana', 'sacola', 'cafe', 'iogurte', 'oeko', 'bituca'].map((id) =>
	ITENS_BALDINHO.find((item) => item.id === id),
);

const FOTOS = [
	{ src: fotoEduFora, alt: 'Integrante da Ciclo Vida falando para um grupo sentado ao ar livre', legenda: 'Conversa sobre resíduos orgânicos e compostagem' },
	{ src: fotoPicape, alt: 'Picape com a marca Ciclo Vida carregando bombonas azuis', legenda: 'Bombonas a caminho do pátio', formato: 'paisagem' },
	{ src: fotoEduSala, alt: 'Estudantes observam materiais de compostagem sobre uma mesa', legenda: 'Oficina de compostagem em sala de aula' },
	{ src: fotoBaldinhos, alt: 'Dezenas de baldinhos brancos com a marca Ciclo Vida', legenda: 'Os baldinhos, prontos para a próxima rodada' },
	{ src: fotoPatioLargo, alt: 'Leiras de compostagem ladeadas por baldes, com céu aberto ao fundo', legenda: 'O pátio de compostagem', formato: 'paisagem' },
	{ src: fotoTriciclo, alt: 'Triciclo azul de coleta com baldes na garupa', legenda: 'O triciclo de coleta' },
];

export default function HomePage() {
	return (
		<>
			{/* ---------- abertura: acima da terra ---------- */}
			<section className="abertura" aria-labelledby="abertura-titulo">
				<div className="conteudo abertura__grade">
					<div className="abertura__texto">
						<h1 id="abertura-titulo">Resto de comida não é lixo.</h1>
						<p className="abertura__lead">
							A Ciclo Vida coleta os resíduos orgânicos da sua casa de bicicleta, transforma tudo em adubo no nosso
							pátio de compostagem e devolve vida para a terra de Rio Claro.
						</p>
						<div className="abertura__acoes">
							<a
								className="botao botao--principal"
								href={whatsappLink(SERVICOS[0].mensagem)}
								target="_blank"
								rel="noreferrer"
							>
								<TbBrandWhatsapp />
								Quero o baldinho
							</a>
							<Link className="botao botao--contorno" href="/#ciclo">
								Ver como funciona
							</Link>
						</div>
					</div>

					<figure className="abertura__foto">
						<Image
							src={fotoPatio}
							alt="Pátio de compostagem da Ciclo Vida: leiras ladeadas por baldes brancos"
							preload
							sizes="(max-width: 900px) 100vw, 460px"
						/>
						<figcaption>Nosso pátio de compostagem</figcaption>
						<p className="abertura__selo">
							<strong>+74 toneladas</strong> fora do aterro
						</p>
					</figure>
				</div>

				<div className="abertura__solo">
					<Roots />
				</div>
			</section>

			{/* ---------- o ciclo ---------- */}
			<CycleWheel />

			{/* ---------- serviços ---------- */}
			<section id="servicos" className="servicos" aria-labelledby="servicos-titulo">
				<div className="conteudo servicos__grade">
					<div className="servicos__cabecalho">
						<h2 id="servicos-titulo" className="titulo-secao">O que a Ciclo Vida faz</h2>
						<p className="intro-secao">
							Coleta, compostagem e educação ambiental, para casas, empresas e escolas de Rio Claro e região.
						</p>
					</div>

					<ul className="servicos__lista">
						{SERVICOS.map((servico) => (
							<li key={servico.id} className="servico">
								<span className="servico__icone">
									<Icone nome={servico.icone} />
								</span>
								<div>
									<h3>{servico.titulo}</h3>
									<p>{servico.texto}</p>
									<a className="link-seta" href={whatsappLink(servico.mensagem)} target="_blank" rel="noreferrer">
										<TbBrandWhatsapp aria-hidden="true" />
										{servico.acao}
									</a>
								</div>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* ---------- compostômetro e calculadora ---------- */}
			<Impacto />

			{/* ---------- jogo ---------- */}
			<section id="pode-ou-nao-pode" className="secao-jogo" aria-labelledby="jogo-titulo">
				<div className="conteudo secao-jogo__grade">
					<div>
						<h2 id="jogo-titulo" className="titulo-secao">Pode ou não pode no baldinho?</h2>
						<p className="intro-secao">
							A compostagem não tem muitos segredos, mas tem uma regra de ouro: separar bem e eliminar o plástico.
							Teste com seis itens do dia a dia.
						</p>
						<Link className="link-seta secao-jogo__guia" href="/baldinho">
							Abrir o guia completo do baldinho
						</Link>
					</div>
					<SortingGame itens={ITENS_DO_JOGO} />
				</div>
			</section>

			{/* ---------- manifesto ---------- */}
			<section className="manifesto" aria-labelledby="manifesto-titulo">
				<div className="conteudo manifesto__grade">
					<h2 id="manifesto-titulo" className="manifesto__pergunta">Por que a coleta é paga?</h2>
					<blockquote className="manifesto__citacao">
						<p>O serviço pago de hoje é adubo para uma política pública amanhã.</p>
					</blockquote>
					<div className="manifesto__texto">
						<p>
							A Ciclo Vida faz o que o poder público ainda não oferece em Rio Claro. Quem assina não contrata só alguém
							para buscar o balde: financia
						</p>
						<ul>
							<li>a logística limpa, de bicicleta;</li>
							<li>a higienização dos baldes;</li>
							<li>a remuneração justa de coletores e colaboradores;</li>
							<li>o processo técnico que transforma resíduo em adubo.</li>
						</ul>
						<p>
							E cada casa que entra vira prova, em dados e em volume, de que a cidade quer e precisa de coleta orgânica
							para todos.
						</p>
						<Link className="link-seta" href="/quem-somos#manifesto">
							Ler o manifesto completo
						</Link>
					</div>
				</div>
			</section>

			{/* ---------- galeria ---------- */}
			<section className="por-ai" aria-labelledby="por-ai-titulo">
				<div className="conteudo">
					<h2 id="por-ai-titulo" className="titulo-secao">Pelas ruas, escolas e pátio</h2>
				</div>
				<Galeria fotos={FOTOS} titulo="Fotos da Ciclo Vida" />
			</section>

			{/* ---------- equipe, parceiros e mídia ---------- */}
			<section className="rede" aria-labelledby="rede-titulo">
				<div className="conteudo">
					<div className="rede__equipe">
						<Image
							src={fotoEquipe}
							alt="Equipe da Ciclo Vida abraçada no pátio de compostagem ao pôr do sol"
							sizes="(max-width: 900px) 100vw, 420px"
						/>
						<div>
							<h2 id="rede-titulo" className="titulo-secao">Quem faz a Ciclo Vida</h2>
							<p className="intro-secao">
								Uma equipe de cooperados que pedala, composta e ensina. Nas palavras deles: não somos uma empresa de
								compostagem, somos um movimento de regeneração.
							</p>
							<Link className="botao botao--contorno rede__botao" href="/quem-somos">
								Conhecer a equipe
							</Link>
						</div>
					</div>

					<div className="rede__colunas">
						<div>
							<h3>Quem caminha com a gente</h3>
							<dl className="rede__parceiros">
								{PARCEIROS.map(({ nome, detalhe }) => (
									<div key={nome}>
										<dt>{nome}</dt>
										<dd>{detalhe}</dd>
									</div>
								))}
							</dl>
						</div>
						<div>
							<h3>Na mídia</h3>
							<ul className="rede__midia">
								{NA_MIDIA.map(({ titulo, veiculo, url }) => (
									<li key={titulo}>
										<a href={url} target="_blank" rel="noreferrer">
											<span className="rede__veiculo">{veiculo}</span>
											<span className="rede__materia">
												{titulo}
												<TbExternalLink aria-hidden="true" />
											</span>
										</a>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</section>

			{/* ---------- contato ---------- */}
			<section id="contato" className="contato" aria-labelledby="contato-titulo">
				<div className="conteudo contato__grade">
					<div>
						<h2 id="contato-titulo" className="titulo-secao">Vamos fechar o ciclo?</h2>
						<p className="intro-secao">
							Atendemos Rio Claro e região. A conversa começa no WhatsApp: escolha o assunto e a mensagem sai pronta.
						</p>
						<ul className="contato__canais">
							<li>
								<a href={`mailto:${CONTATO.email}`}>
									<TbMail aria-hidden="true" />
									{CONTATO.email}
								</a>
							</li>
							<li>
								<a href={CONTATO.instagram} target="_blank" rel="noreferrer">
									<TbBrandInstagram aria-hidden="true" />
									{CONTATO.instagramUser}
								</a>
							</li>
						</ul>
					</div>
					<WhatsappBuilder />
				</div>
			</section>
		</>
	);
}
