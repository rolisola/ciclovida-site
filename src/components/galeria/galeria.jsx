'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { TbArrowLeft, TbArrowRight } from 'react-icons/tb';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import './galeria.css';

/**
 * Faixa de fotos que rola de lado. Dá para arrastar com o mouse,
 * deslizar no celular ou usar os botões.
 */
const Galeria = ({ fotos, titulo }) => {
	const trilhoRef = useRef(null);
	const arraste = useRef(null);
	const reduzirMovimento = usePrefersReducedMotion();

	const rolar = (direcao) => {
		const trilho = trilhoRef.current;
		trilho.scrollBy({ left: direcao * trilho.clientWidth * 0.8, behavior: reduzirMovimento ? 'auto' : 'smooth' });
	};

	const aoPressionar = (e) => {
		if (e.pointerType !== 'mouse') return;
		arraste.current = { x: e.clientX, inicio: trilhoRef.current.scrollLeft, moveu: false };
		trilhoRef.current.classList.add('galeria__trilho--arrastando');
	};

	const aoMover = (e) => {
		if (!arraste.current) return;
		const dx = e.clientX - arraste.current.x;
		if (Math.abs(dx) > 4) arraste.current.moveu = true;
		trilhoRef.current.scrollLeft = arraste.current.inicio - dx;
	};

	const aoSoltar = () => {
		if (!arraste.current) return;
		arraste.current = null;
		trilhoRef.current.classList.remove('galeria__trilho--arrastando');
	};

	return (
		<div className="galeria">
			<div className="galeria__controles">
				<button type="button" onClick={() => rolar(-1)} aria-label={`Fotos anteriores de ${titulo}`}>
					<TbArrowLeft aria-hidden="true" />
				</button>
				<button type="button" onClick={() => rolar(1)} aria-label={`Próximas fotos de ${titulo}`}>
					<TbArrowRight aria-hidden="true" />
				</button>
			</div>
			<ul
				ref={trilhoRef}
				className="galeria__trilho"
				onPointerDown={aoPressionar}
				onPointerMove={aoMover}
				onPointerUp={aoSoltar}
				onPointerLeave={aoSoltar}
				aria-label={titulo}
			>
				{fotos.map(({ src, alt, legenda, formato }) => (
					<li key={legenda} className={`galeria__item galeria__item--${formato ?? 'retrato'}`}>
						<figure>
							<Image src={src} alt={alt} draggable={false} sizes="(max-width: 768px) 80vw, 440px" />
							<figcaption>{legenda}</figcaption>
						</figure>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Galeria;
