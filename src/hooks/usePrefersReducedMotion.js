import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

const subscribe = (callback) => {
	const media = window.matchMedia(query);
	media.addEventListener('change', callback);
	return () => media.removeEventListener('change', callback);
};

const usePrefersReducedMotion = () =>
	useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);

export default usePrefersReducedMotion;
