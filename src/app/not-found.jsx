import Link from 'next/link';
import Roots from '../components/roots/roots';
import './not-found.css';

export const metadata = {
	title: 'Página não encontrada',
};

export default function NotFound() {
	return (
		<section className="nao-encontrada" aria-labelledby="nao-encontrada-titulo">
			<div className="conteudo">
				<h1 id="nao-encontrada-titulo">Esta página virou adubo.</h1>
				<p>O endereço que você abriu não existe. Volte para o começo do ciclo e siga por lá.</p>
				<Link className="botao botao--principal" href="/">
					Voltar para o início
				</Link>
			</div>
			<div className="nao-encontrada__raizes">
				<Roots />
			</div>
		</section>
	);
}
