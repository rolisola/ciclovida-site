import rootsSvg from '../../assets/brand/roots.svg?raw';
import './roots.css';

const [, , largura, altura] = rootsSvg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const caminho = rootsSvg.match(/ d="([^"]+)"/)[1];

/**
 * As raízes do logo da Ciclo Vida. Ficam no limite entre a superfície
 * (o que a gente vê) e o solo (onde o ciclo acontece).
 * O desenho ocupa toda a largura sem distorcer; o que passar da altura é cortado embaixo.
 */
const Roots = ({ className = '' }) => (
	<svg
		className={`raizes ${className}`}
		viewBox={`0 0 ${largura} ${altura}`}
		preserveAspectRatio="xMidYMin slice"
		aria-hidden="true"
		focusable="false"
	>
		<path d={caminho} fill="currentColor" fillRule="evenodd" />
	</svg>
);

export default Roots;
