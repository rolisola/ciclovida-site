'use client';

import useInView from '../../hooks/useInView';

const DIGITOS = '0123456789'.split('');

/**
 * Contador no estilo odômetro de bicicleta: cada dígito rola até o valor
 * quando o contador aparece na tela.
 */
const Odometro = ({ valor, rotulo }) => {
	const [ref, visivel] = useInView({ threshold: 0.6 });
	const texto = valor.toLocaleString('pt-BR');

	return (
		<p ref={ref} className={`odometro ${visivel ? 'odometro--rodando' : ''}`}>
			<span className="sr-only">{`${texto} ${rotulo}`}</span>
			<span className="odometro__visor" aria-hidden="true">
				{texto.split('').map((caractere, i) =>
					/\d/.test(caractere) ? (
						<span key={i} className="odometro__casa">
							<span
								className="odometro__fita"
								style={{
									'--digito': Number(caractere),
									'--atraso': `${(texto.length - i) * 90}ms`,
								}}
							>
								{DIGITOS.map((d) => (
									<span key={d}>{d}</span>
								))}
							</span>
						</span>
					) : (
						<span key={i} className="odometro__ponto">
							{caractere}
						</span>
					),
				)}
				<span className="odometro__unidade">kg</span>
			</span>
		</p>
	);
};

export default Odometro;
