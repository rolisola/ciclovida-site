'use client';

import { useId, useState } from 'react';
import { TbMinus, TbPlus } from 'react-icons/tb';
import Odometro from './odometro';
import { CALCULADORA, COMPOSTOMETRO, RELATORIO_2025 } from '../../data/site';
import './impacto.css';

const formatar = (numero) => numero.toLocaleString('pt-BR');
const arredondar = (kg) => (kg >= 100 ? Math.round(kg / 10) * 10 : Math.round(kg));

const MIN_PESSOAS = 1;
const MAX_PESSOAS = 8;

const Impacto = () => {
	const [pessoas, setPessoas] = useState(3);
	const idPessoas = useId();

	const residuoAno = pessoas * CALCULADORA.kgOrganicoPorPessoaDia * 365;
	const linhasDaCasa = [
		{ rotulo: 'Resíduo orgânico fora do aterro', valor: arredondar(residuoAno), unidade: 'kg' },
		{ rotulo: 'Composto que ele vira', valor: arredondar(residuoAno * CALCULADORA.compostoPorKg), unidade: 'kg' },
		{ rotulo: 'Gás carbônico equivalente evitado', valor: arredondar(residuoAno * CALCULADORA.co2PorKg), unidade: 'kg' },
		{ rotulo: 'Adubo que chega na sua casa', valor: CALCULADORA.aduboPorMesKg * 12, unidade: 'kg' },
	];

	const mudarPessoas = (delta) =>
		setPessoas((atual) => Math.min(MAX_PESSOAS, Math.max(MIN_PESSOAS, atual + delta)));

	return (
		<section id="impacto" className="impacto" aria-labelledby="impacto-titulo">
			<div className="conteudo">
				<div className="impacto__topo">
					<div>
						<h2 id="impacto-titulo" className="titulo-secao">Compostômetro</h2>
						<p className="intro-secao">
							Tudo o que a Ciclo Vida já tirou do aterro de Rio Claro desde {COMPOSTOMETRO.desde} e
							transformou em adubo.
						</p>
					</div>
					<div className="impacto__contador">
						<Odometro valor={COMPOSTOMETRO.totalKg} rotulo="de resíduos orgânicos compostados" />
						<p className="impacto__legenda">
							de resíduos orgânicos compostados, contagem de {COMPOSTOMETRO.atualizadoEm}
						</p>
					</div>
				</div>

				<div className="impacto__boletins">
					<article className="boletim">
						<h3 className="boletim__titulo">Relatório de impacto 2025</h3>
						<dl className="boletim__linhas">
							{RELATORIO_2025.map(({ rotulo, valor, unidade }) => (
								<div key={rotulo} className="boletim__linha">
									<dt>{rotulo}</dt>
									<dd>
										{formatar(valor)}
										{unidade && <abbr title={unidade === 't' ? 'toneladas' : 'quilômetros'}> {unidade}</abbr>}
									</dd>
								</div>
							))}
						</dl>
					</article>

					<article className="boletim boletim--casa" aria-labelledby="calculadora-titulo">
						<h3 id="calculadora-titulo" className="boletim__titulo">E se fosse a sua casa?</h3>

						<div className="calculadora__controle">
							<label htmlFor={idPessoas}>Pessoas morando com você</label>
							<div className="calculadora__seletor">
								<button
									type="button"
									onClick={() => mudarPessoas(-1)}
									disabled={pessoas === MIN_PESSOAS}
									aria-label="Uma pessoa a menos"
								>
									<TbMinus aria-hidden="true" />
								</button>
								<input
									id={idPessoas}
									type="range"
									min={MIN_PESSOAS}
									max={MAX_PESSOAS}
									value={pessoas}
									onChange={(e) => setPessoas(Number(e.target.value))}
									aria-valuetext={`${pessoas} ${pessoas === 1 ? 'pessoa' : 'pessoas'}`}
									style={{ '--preenchido': `${((pessoas - MIN_PESSOAS) / (MAX_PESSOAS - MIN_PESSOAS)) * 100}%` }}
								/>
								<button
									type="button"
									onClick={() => mudarPessoas(1)}
									disabled={pessoas === MAX_PESSOAS}
									aria-label="Uma pessoa a mais"
								>
									<TbPlus aria-hidden="true" />
								</button>
								<output htmlFor={idPessoas} className="calculadora__pessoas">
									{pessoas}
								</output>
							</div>
						</div>

						<p className="calculadora__periodo">Em um ano, aproximadamente:</p>
						<dl className="boletim__linhas" aria-live="polite">
							{linhasDaCasa.map(({ rotulo, valor, unidade }) => (
								<div key={rotulo} className="boletim__linha">
									<dt>{rotulo}</dt>
									<dd>
										{formatar(valor)} {unidade}
										<span className="sr-only"> por ano</span>
									</dd>
								</div>
							))}
						</dl>
						<p className="boletim__nota">
							Estimativa com cerca de 0,5 kg de resíduo orgânico por pessoa por dia e com as
							proporções medidas pela Ciclo Vida em 2025.
						</p>
					</article>
				</div>
			</div>
		</section>
	);
};

export default Impacto;
