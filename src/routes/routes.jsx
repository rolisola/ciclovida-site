import { Routes, Route } from 'react-router-dom';
import Home from '../pages/home/home';
import QuemSomos from '../pages/quemsomos/quemsomos';
import Baldinho from '../pages/baldinho/baldinho';
import NotFound from '../pages/notfound/notfound';

const AppRoutes = () => {
	return (
		<Routes>
			<Route path="/" element={<Home />} />
			<Route path="/quem-somos" element={<QuemSomos />} />
			<Route path="/baldinho" element={<Baldinho />} />
			<Route path="*" element={<NotFound />} />
		</Routes>
	);
};

export default AppRoutes;
