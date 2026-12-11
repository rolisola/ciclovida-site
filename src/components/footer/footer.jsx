import { Link } from 'react-router-dom';
import { TbBrandInstagram, TbBrandWhatsapp, TbMail, TbLink } from 'react-icons/tb';
import Logo from '../logo/logo';
import { CONTATO, whatsappLink } from '../../data/site';
import './footer.css';

const Footer = () => (
	<footer className="rodape">
		<div className="conteudo rodape__grade">
			<div className="rodape__marca">
				<Logo variante="empe" className="rodape__logo" />
				<p>Compostagem e educação ambiental em {CONTATO.cidade}. Mantendo as raízes fortes.</p>
			</div>

			<nav className="rodape__coluna" aria-label="Páginas">
				<h2 className="rodape__titulo">Páginas</h2>
				<ul>
					<li><Link to="/">Início</Link></li>
					<li><Link to="/#servicos">Serviços</Link></li>
					<li><Link to="/baldinho">Guia do baldinho</Link></li>
					<li><Link to="/quem-somos">Quem somos</Link></li>
				</ul>
			</nav>

			<div className="rodape__coluna">
				<h2 className="rodape__titulo">Fale com a gente</h2>
				<ul>
					<li>
						<a href={whatsappLink()} target="_blank" rel="noreferrer">
							<TbBrandWhatsapp aria-hidden="true" /> {CONTATO.whatsappExibicao}
						</a>
					</li>
					<li>
						<a href={`mailto:${CONTATO.email}`}>
							<TbMail aria-hidden="true" /> {CONTATO.email}
						</a>
					</li>
					<li>
						<a href={CONTATO.instagram} target="_blank" rel="noreferrer">
							<TbBrandInstagram aria-hidden="true" /> {CONTATO.instagramUser}
						</a>
					</li>
					<li>
						<a href={CONTATO.linktree} target="_blank" rel="noreferrer">
							<TbLink aria-hidden="true" /> Todos os links
						</a>
					</li>
				</ul>
			</div>
		</div>

		<div className="conteudo rodape__base">
			<p>© {new Date().getFullYear()} Ciclo Vida</p>
			<p>
				Site desenvolvido por{' '}
				<a href="https://github.com/rolisola" target="_blank" rel="noreferrer">
					rolisola
				</a>
			</p>
		</div>
	</footer>
);

export default Footer;
