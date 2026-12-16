'use client';

import { useState } from 'react';
import Image from 'next/image';
import { TbArrowLeft, TbArrowRight } from 'react-icons/tb';
import './teamdeck.css';

const INCLINACOES = [-3, 2.5, -1.5, 3.5, -2];

/**
 * Os cartões "quem somos" da equipe, empilhados como um baralho.
 * Clique no cartão da frente (ou use as setas) para passar para o próximo.
 */
const TeamDeck = ({ pessoas }) => {
	const [inicio, setInicio] = useState(0);
	const [saindo, setSaindo] = useState(null);
	const total = pessoas.length;
	const atual = pessoas[inicio];

	const passar = (direcao) => {
		if (saindo) return;
		setSaindo(direcao);
		window.setTimeout(
			() => {
				setInicio((i) => (i + direcao + total) % total);
				setSaindo(null);
			},
			window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 320,
		);
	};

	const aoTeclar = (e) => {
		if (e.key === 'ArrowRight') passar(1);
		if (e.key === 'ArrowLeft') passar(-1);
	};

	const ordem = Array.from({ length: total }, (_, i) => pessoas[(inicio + i) % total]);

	return (
		<div className="baralho">
			<div className="baralho__mesa" onKeyDown={aoTeclar}>
				{ordem
					.map((pessoa, posicao) => (
						<button
							key={pessoa.id}
							type="button"
							className={`baralho__carta ${posicao === 0 && saindo ? `baralho__carta--saindo-${saindo > 0 ? 'dir' : 'esq'}` : ''}`}
							style={{ '--posicao': posicao, '--inclinacao': `${INCLINACOES[(inicio + posicao) % INCLINACOES.length]}deg` }}
							onClick={() => passar(1)}
							tabIndex={posicao === 0 ? 0 : -1}
							aria-hidden={posicao === 0 ? undefined : true}
							aria-label={`${pessoa.nome}, ${pessoa.papel}. Ver o próximo cartão`}
						>
							<Image
								src={pessoa.cartao}
								alt=""
								draggable={false}
								loading={posicao < 2 ? 'eager' : 'lazy'}
								sizes="(max-width: 820px) 340px, 400px"
							/>
						</button>
					))
					.reverse()}
			</div>

			<div className="baralho__legenda">
				<div aria-live="polite">
					<h3>{atual.nome}</h3>
					<p className="baralho__papel">{atual.papel}</p>
					<ul>
						{atual.fatos.map((fato) => (
							<li key={fato}>{fato}</li>
						))}
					</ul>
				</div>
				<div className="baralho__controles">
					<button type="button" onClick={() => passar(-1)} aria-label="Cartão anterior">
						<TbArrowLeft aria-hidden="true" />
					</button>
					<span aria-hidden="true">
						{inicio + 1} / {total}
					</span>
					<button type="button" onClick={() => passar(1)} aria-label="Próximo cartão">
						<TbArrowRight aria-hidden="true" />
					</button>
				</div>
			</div>
		</div>
	);
};

export default TeamDeck;
