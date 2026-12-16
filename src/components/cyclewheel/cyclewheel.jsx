'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ETAPAS_DO_CICLO } from '../../data/site';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import Icone from '../icone/icone';
import './cyclewheel.css';

const TOTAL = ETAPAS_DO_CICLO.length;
const GRAUS_POR_ETAPA = 360 / TOTAL;
const RAIOS = 36;

const limitar = (valor, min, max) => Math.min(Math.max(valor, min), max);

/**
 * Faz a roda "parar" um pouco em cada etapa: o giro acontece no meio
 * de cada trecho do scroll, e nas pontas a roda fica parada na etapa.
 */
const comPausaNasEtapas = (posicao) => {
	const etapa = Math.floor(posicao);
	const fracao = posicao - etapa;
	const t = limitar((fracao - 0.22) / 0.56, 0, 1);
	return etapa + t * t * (3 - 2 * t);
};

const raiosDaRoda = Array.from({ length: RAIOS }, (_, i) => {
	const angulo = (i / RAIOS) * Math.PI * 2;
	const desvio = (i % 2 ? 1 : -1) * 0.22;
	return {
		x1: Math.cos(angulo + desvio) * 24,
		y1: Math.sin(angulo + desvio) * 24,
		x2: Math.cos(angulo) * 196,
		y2: Math.sin(angulo) * 196,
	};
});

/**
 * "Como o ciclo funciona": uma roda de bicicleta que gira conforme a página rola.
 * Cada raio marcado é uma etapa do caminho do resíduo, da cozinha de volta para a terra.
 */
const CycleWheel = () => {
	const secaoRef = useRef(null);
	const [posicao, setPosicao] = useState(0);
	const reduzirMovimento = usePrefersReducedMotion();

	useEffect(() => {
		let quadro = 0;

		const medir = () => {
			quadro = 0;
			const secao = secaoRef.current;
			if (!secao) return;
			const { top, height } = secao.getBoundingClientRect();
			const percurso = height - window.innerHeight;
			const progresso = percurso > 0 ? limitar(-top / percurso, 0, 1) : 0;
			setPosicao(progresso * (TOTAL - 1));
		};

		const agendar = () => {
			if (!quadro) quadro = window.requestAnimationFrame(medir);
		};

		agendar();
		window.addEventListener('scroll', agendar, { passive: true });
		window.addEventListener('resize', agendar);
		return () => {
			window.cancelAnimationFrame(quadro);
			window.removeEventListener('scroll', agendar);
			window.removeEventListener('resize', agendar);
		};
	}, []);

	const giro = comPausaNasEtapas(posicao);
	const ativa = Math.round(posicao);

	const irParaEtapa = (indice) => {
		const secao = secaoRef.current;
		const { top, height } = secao.getBoundingClientRect();
		const percurso = height - window.innerHeight;
		window.scrollTo({
			top: window.scrollY + top + (indice / (TOTAL - 1)) * percurso + 2,
			behavior: reduzirMovimento ? 'auto' : 'smooth',
		});
	};

	return (
		<section id="ciclo" ref={secaoRef} className="ciclo" aria-labelledby="ciclo-titulo">
			<div className="ciclo__palco">
				<div className="conteudo ciclo__grade">
					<header className="ciclo__cabecalho">
						<h2 id="ciclo-titulo" className="titulo-secao">Como o ciclo funciona</h2>
						<p className="ciclo__contador" aria-hidden="true">
							Etapa {ativa + 1} de {TOTAL}
						</p>
					</header>

					<div className="roda" style={{ '--giro': `${giro * GRAUS_POR_ETAPA}deg` }}>
						<svg className="roda__quadro" viewBox="-260 -300 520 540" aria-hidden="true" focusable="false">
							<path d="M0 0 L-74 -248" className="roda__garfo" />
							<path d="M-150 -262 C-112 -250 -60 -246 -8 -258" className="roda__guidao" />
						</svg>

						<div className="roda__giro">
							<svg viewBox="-230 -230 460 460" aria-hidden="true" focusable="false">
								<circle r="214" className="roda__pneu" />
								<circle r="214" className="roda__cravos" />
								<circle r="199" className="roda__aro" />
								{raiosDaRoda.map((raio, i) => (
									<line key={i} {...raio} className="roda__raio" />
								))}
								<circle r="30" className="roda__cubo" />
								<circle r="9" className="roda__eixo" />
							</svg>

							{ETAPAS_DO_CICLO.map((etapa, i) => (
								<button
									key={etapa.id}
									type="button"
									className={`roda__etapa ${i === ativa ? 'roda__etapa--ativa' : ''}`}
									style={{ '--angulo': `${-i * GRAUS_POR_ETAPA}deg` }}
									onClick={() => irParaEtapa(i)}
									aria-label={`Etapa ${i + 1}: ${etapa.titulo}`}
									aria-current={i === ativa ? 'step' : undefined}
								>
									<Icone nome={etapa.icone} />
								</button>
							))}
						</div>

						<svg className="roda__marcador" viewBox="-260 -300 520 540" aria-hidden="true" focusable="false">
							<path d="M286 -18 L262 0 L286 18 Z" className="roda__seta roda__seta--lado" />
							<path d="M-18 286 L0 262 L18 286 Z" className="roda__seta roda__seta--baixo" />
						</svg>
					</div>

					<ol className="ciclo__etapas" aria-hidden="true">
						{ETAPAS_DO_CICLO.map((etapa, i) => (
							<li key={etapa.id} className={`ciclo__etapa ${i === ativa ? 'ciclo__etapa--ativa' : ''}`}>
								<figure className="ciclo__foto">
									<Image src={etapa.foto} alt="" sizes="(max-width: 860px) 96px, 28vw" />
								</figure>
								<div className="ciclo__texto">
									<p className="ciclo__numero">{i + 1}</p>
									<h3>{etapa.titulo}</h3>
									<p>{etapa.texto}</p>
								</div>
							</li>
						))}
					</ol>

					<ol className="sr-only">
						{ETAPAS_DO_CICLO.map((etapa) => (
							<li key={etapa.id}>
								<h3>{etapa.titulo}</h3>
								<p>{etapa.texto}</p>
							</li>
						))}
					</ol>
				</div>
			</div>
		</section>
	);
};

export default CycleWheel;
