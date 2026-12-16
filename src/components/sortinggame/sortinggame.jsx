'use client';

import { useRef, useState } from 'react';
import { TbBucket, TbRecycle, TbRefresh, TbCheck, TbX } from 'react-icons/tb';
import './sortinggame.css';

const DESTINOS = [
	{ id: 'baldinho', nome: 'Vai no baldinho', Icone: TbBucket },
	{ id: 'fora', nome: 'Fica fora do baldinho', Icone: TbRecycle },
];

const DISTANCIA_PARA_ARRASTAR = 6;

/**
 * Jogo "Pode ou não pode?": arraste (ou toque e escolha) cada item para
 * o baldinho ou para fora dele. Todo item termina no lugar certo, com a explicação.
 */
const SortingGame = ({ itens }) => {
	const [restantes, setRestantes] = useState(itens);
	const [separados, setSeparados] = useState({ baldinho: [], fora: [] });
	const [selecionado, setSelecionado] = useState(null);
	const [retorno, setRetorno] = useState(null);
	const [acertos, setAcertos] = useState(0);
	const [arraste, setArraste] = useState(null);
	const [destinoSobArraste, setDestinoSobArraste] = useState(null);

	const destinosRef = useRef({});
	const gesto = useRef(null);
	const ignorarClique = useRef(false);

	const terminou = restantes.length === 0;

	const separar = (item, destino) => {
		const acertou = (destino === 'baldinho') === item.pode;
		const lugarCerto = item.pode ? 'baldinho' : 'fora';
		setRetorno({ item, acertou });
		setAcertos((total) => total + (acertou ? 1 : 0));
		setRestantes((lista) => lista.filter((i) => i.id !== item.id));
		setSeparados((atual) => ({ ...atual, [lugarCerto]: [...atual[lugarCerto], item] }));
		setSelecionado(null);
	};

	const recomecar = () => {
		setRestantes(itens);
		setSeparados({ baldinho: [], fora: [] });
		setSelecionado(null);
		setRetorno(null);
		setAcertos(0);
	};

	const destinoNoPonto = (x, y) =>
		DESTINOS.find(({ id }) => {
			const caixa = destinosRef.current[id]?.getBoundingClientRect();
			return caixa && x >= caixa.left && x <= caixa.right && y >= caixa.top && y <= caixa.bottom;
		})?.id ?? null;

	// ---- arrastar com mouse ou caneta (no toque, vale o "toque e escolha")
	const aoPressionar = (e, item) => {
		if (e.pointerType === 'touch' || e.button !== 0) return;
		gesto.current = { item, x: e.clientX, y: e.clientY, arrastando: false };
		e.currentTarget.setPointerCapture(e.pointerId);
	};

	const aoMover = (e) => {
		const atual = gesto.current;
		if (!atual) return;
		const dx = e.clientX - atual.x;
		const dy = e.clientY - atual.y;
		if (!atual.arrastando && Math.hypot(dx, dy) < DISTANCIA_PARA_ARRASTAR) return;
		atual.arrastando = true;
		setArraste({ id: atual.item.id, dx, dy });
		setDestinoSobArraste(destinoNoPonto(e.clientX, e.clientY));
	};

	const aoSoltar = (e) => {
		const atual = gesto.current;
		gesto.current = null;
		if (!atual?.arrastando) return;
		// o navegador dispara um "click" logo depois do pointerup; ele não deve virar seleção
		ignorarClique.current = true;
		window.setTimeout(() => {
			ignorarClique.current = false;
		}, 0);
		const destino = destinoNoPonto(e.clientX, e.clientY);
		setArraste(null);
		setDestinoSobArraste(null);
		if (destino) separar(atual.item, destino);
	};

	const aoClicarItem = (item) => {
		if (ignorarClique.current) return;
		setSelecionado((atual) => (atual?.id === item.id ? null : item));
	};

	return (
		<div className={`jogo ${selecionado ? 'jogo--escolhendo' : ''}`}>
			<p className="jogo__instrucao" id="jogo-instrucao">
				{terminou
					? 'Pronto! Tudo separado.'
					: 'Arraste cada item para o lugar certo. No celular, toque no item e depois no destino.'}
			</p>

			{!terminou && (
				<ul className="jogo__itens" aria-describedby="jogo-instrucao">
					{restantes.map((item) => {
						const emArraste = arraste?.id === item.id;
						return (
							<li key={item.id}>
								<button
									type="button"
									className={`jogo__item ${selecionado?.id === item.id ? 'jogo__item--selecionado' : ''} ${
										emArraste ? 'jogo__item--arrastando' : ''
									}`}
									style={emArraste ? { transform: `translate(${arraste.dx}px, ${arraste.dy}px)` } : undefined}
									aria-pressed={selecionado?.id === item.id}
									onClick={() => aoClicarItem(item)}
									onPointerDown={(e) => aoPressionar(e, item)}
									onPointerMove={aoMover}
									onPointerUp={aoSoltar}
									onPointerCancel={aoSoltar}
								>
									<span className="jogo__emoji" aria-hidden="true">
										{item.emoji}
									</span>
									{item.nome}
								</button>
							</li>
						);
					})}
				</ul>
			)}

			<div className="jogo__destinos">
				{DESTINOS.map(({ id, nome, Icone }) => (
					<button
						key={id}
						type="button"
						ref={(el) => {
							destinosRef.current[id] = el;
						}}
						className={`jogo__destino jogo__destino--${id} ${destinoSobArraste === id ? 'jogo__destino--sob' : ''}`}
						onClick={() =>
							selecionado ? separar(selecionado, id) : setRetorno({ dica: 'Primeiro escolha um item da lista.' })
						}
						aria-label={selecionado ? `Colocar ${selecionado.nome}: ${nome}` : nome}
					>
						<span className="jogo__destino-cabecalho">
							<Icone aria-hidden="true" />
							{nome}
						</span>
						<span className="jogo__pilha" aria-hidden="true">
							{separados[id].map((item) => (
								<span key={item.id} title={item.nome}>
									{item.emoji}
								</span>
							))}
						</span>
					</button>
				))}
			</div>

			<div className="jogo__retorno" aria-live="polite">
				{retorno?.dica && <p className="jogo__mensagem">{retorno.dica}</p>}
				{retorno?.item && (
					<p className={`jogo__mensagem ${retorno.acertou ? 'jogo__mensagem--certo' : 'jogo__mensagem--errado'}`}>
						{retorno.acertou ? <TbCheck aria-hidden="true" /> : <TbX aria-hidden="true" />}
						<span>
							<strong>
								{retorno.acertou ? 'Isso! ' : 'Quase. '}
								{retorno.item.nome} {retorno.item.pode ? 'vai no baldinho.' : 'fica fora do baldinho.'}
							</strong>{' '}
							{retorno.item.porque}
						</span>
					</p>
				)}
			</div>

			{terminou && (
				<div className="jogo__fim">
					<p>
						Você acertou <strong>{acertos}</strong> de {itens.length}.
					</p>
					<button type="button" className="botao botao--contorno" onClick={recomecar}>
						<TbRefresh />
						Jogar de novo
					</button>
				</div>
			)}
		</div>
	);
};

export default SortingGame;
