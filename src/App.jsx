import { BrowserRouter } from 'react-router-dom';
import Header from './components/header/header';
import Footer from './components/footer/footer';
import ScrollToHash from './components/scrolltohash/scrolltohash';
import AppRoutes from './routes/routes';

function App() {
	return (
		<BrowserRouter>
			<ScrollToHash />
			<a className="pular-conteudo" href="#conteudo">Pular para o conteúdo</a>
			<Header />
			<main id="conteudo">
				<AppRoutes />
			</main>
			<Footer />
		</BrowserRouter>
	);
}

export default App;
