import { Link } from 'react-router-dom';
import Roots from '../../components/roots/roots';
import './notfound.css';

const NotFound = () => (
	<section className="nao-encontrada" aria-labelledby="nao-encontrada-titulo">
		<div className="conteudo">
			<h1 id="nao-encontrada-titulo">Esta página virou adubo.</h1>
			<p>O endereço que você abriu não existe. Volte para o começo do ciclo e siga por lá.</p>
			<Link className="botao botao--principal" to="/">
				Voltar para o início
			</Link>
		</div>
		<div className="nao-encontrada__raizes">
			<Roots />
		</div>
	</section>
);

export default NotFound;
