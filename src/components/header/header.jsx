'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TbBrandWhatsapp } from 'react-icons/tb';
import useCompactOnScroll from '../../hooks/useCompactOnScroll';
import Logo from '../logo/logo';
import { whatsappLink } from '../../data/site';
import './header.css';

const LINKS = [
	{ to: '/#ciclo', rotulo: 'Como funciona' },
	{ to: '/#servicos', rotulo: 'Serviços' },
	{ to: '/baldinho', rotulo: 'Guia do baldinho' },
	{ to: '/quem-somos', rotulo: 'Quem somos' },
];

const Header = () => {
	const [menuAberto, setMenuAberto] = useState(false);
	const pathname = usePathname();
	const { compact, scrolled } = useCompactOnScroll({ offset: 60, disabled: menuAberto });
	const fecharMenu = () => setMenuAberto(false);

	// Esc fecha o menu mobile
	useEffect(() => {
		if (!menuAberto) return;
		const onKey = (e) => e.key === 'Escape' && setMenuAberto(false);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [menuAberto]);

	return (
		<header
			className={[
				'header',
				compact && 'header--compacto',
				scrolled && 'header--rolado',
				menuAberto && 'header--menu-aberto',
			]
				.filter(Boolean)
				.join(' ')}
		>
			<div className="header__barra conteudo">
				<Link href="/" className="header__logo" aria-label="Ciclo Vida, página inicial" onClick={fecharMenu}>
					<Logo />
				</Link>

				<button
					type="button"
					className="header__menu-botao"
					aria-expanded={menuAberto}
					aria-controls="menu-principal"
					onClick={() => setMenuAberto((aberto) => !aberto)}
				>
					<span className="sr-only">{menuAberto ? 'Fechar menu' : 'Abrir menu'}</span>
					<span className="header__menu-linhas" aria-hidden="true" />
				</button>

				<nav id="menu-principal" className="header__nav" aria-label="Principal">
					<ul>
						{LINKS.map(({ to, rotulo }) => {
							const ativo = !to.includes('#') && pathname === to;
							return (
								<li key={to}>
									<Link
										href={to}
										onClick={fecharMenu}
										className={`header__link ${ativo ? 'header__link--ativo' : ''}`}
									>
										{rotulo}
									</Link>
								</li>
							);
						})}
					</ul>
					<a
						className="botao botao--principal header__cta"
						href={whatsappLink('Olá, Ciclo Vida! Vim pelo site e quero saber mais.')}
						target="_blank"
						rel="noreferrer"
					>
						<TbBrandWhatsapp />
						Chamar no WhatsApp
					</a>
				</nav>
			</div>
		</header>
	);
};

export default Header;
