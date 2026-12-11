import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Ao trocar de página, volta ao topo. Se a URL tiver âncora (ex.: /#servicos),
 * rola até o elemento com esse id: o React Router não faz isso sozinho.
 * A distância do header fixo é tratada via scroll-padding-top (base.css).
 */
const ScrollToHash = () => {
	const { pathname, hash } = useLocation();

	useEffect(() => {
		const frame = window.requestAnimationFrame(() => {
			if (!hash) {
				window.scrollTo({ top: 0 });
				return;
			}
			const id = decodeURIComponent(hash.slice(1));
			document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});

		return () => window.cancelAnimationFrame(frame);
	}, [pathname, hash]);

	return null;
};

export default ScrollToHash;
