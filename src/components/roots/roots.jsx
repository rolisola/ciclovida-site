import { ROOTS_PATH, ROOTS_VIEWBOX } from '../../assets/brand/rootsData';
import './roots.css';

/**
 * As raízes do logo da Ciclo Vida. Ficam no limite entre a superfície
 * (o que a gente vê) e o solo (onde o ciclo acontece).
 * O desenho ocupa toda a largura sem distorcer; o que passar da altura é cortado embaixo.
 */
const Roots = ({ className = '' }) => (
	<svg
		className={`raizes ${className}`}
		viewBox={ROOTS_VIEWBOX}
		preserveAspectRatio="xMidYMin slice"
		aria-hidden="true"
		focusable="false"
	>
		<path d={ROOTS_PATH} fill="currentColor" fillRule="evenodd" />
	</svg>
);

export default Roots;
