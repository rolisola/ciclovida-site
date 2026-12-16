import './logo.css';

/**
 * Logo da Ciclo Vida, vetorizado a partir da arte oficial.
 * Usa o SVG como máscara para herdar a cor do texto (currentColor).
 */
const Logo = ({ variante = 'horizontal', className = '' }) => {
	const src = variante === 'horizontal' ? '/brand/logo-horizontal.svg' : '/brand/logo-wordmark.svg';

	return (
		<span
			role="img"
			aria-label="Ciclo Vida"
			className={`logo logo--${variante} ${className}`}
			style={{ '--logo-src': `url("${src}")` }}
		/>
	);
};

export default Logo;
