import { useEffect, useRef, useState } from 'react';

/** true a partir da primeira vez que o elemento aparece na tela. */
const useInView = ({ threshold = 0.3, rootMargin = '0px' } = {}) => {
	const ref = useRef(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el || inView) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setInView(true);
					observer.disconnect();
				}
			},
			{ threshold, rootMargin },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, [threshold, rootMargin, inView]);

	return [ref, inView];
};

export default useInView;
