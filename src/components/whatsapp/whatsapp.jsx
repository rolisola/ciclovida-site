'use client';

import { useId, useState } from 'react';
import { TbBrandWhatsapp } from 'react-icons/tb';
import { SERVICOS, whatsappLink } from '../../data/site';
import './whatsapp.css';

const ASSUNTOS = [
	...SERVICOS.map(({ id, titulo, mensagem }) => ({ id, titulo, mensagem })),
	{ id: 'outro', titulo: 'Outro assunto', mensagem: 'Olá, Ciclo Vida! Vim pelo site e quero conversar.' },
];

/**
 * Monta a primeira mensagem para o WhatsApp da Ciclo Vida.
 * Nada é enviado pelo site: o botão só abre a conversa com o texto pronto.
 */
const WhatsappBuilder = () => {
	const [assunto, setAssunto] = useState(ASSUNTOS[0]);
	const [nome, setNome] = useState('');
	const [bairro, setBairro] = useState('');
	const id = useId();

	const partes = [assunto.mensagem];
	if (nome.trim()) partes.push(`Meu nome é ${nome.trim()}.`);
	if (bairro.trim()) partes.push(`Moro no bairro ${bairro.trim()}.`);
	const mensagem = partes.join(' ');

	return (
		<form className="whats" onSubmit={(e) => e.preventDefault()}>
			<fieldset className="whats__assuntos">
				<legend>Sobre o que você quer falar?</legend>
				<div className="whats__chips">
					{ASSUNTOS.map((opcao) => (
						<label key={opcao.id} className="whats__chip">
							<input
								type="radio"
								name={`${id}-assunto`}
								value={opcao.id}
								checked={assunto.id === opcao.id}
								onChange={() => setAssunto(opcao)}
							/>
							<span>{opcao.titulo}</span>
						</label>
					))}
				</div>
			</fieldset>

			<div className="whats__campos">
				<label className="whats__campo">
					<span>Seu nome (opcional)</span>
					<input type="text" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="given-name" maxLength={60} />
				</label>
				<label className="whats__campo">
					<span>Seu bairro (opcional)</span>
					<input type="text" value={bairro} onChange={(e) => setBairro(e.target.value)} maxLength={60} />
				</label>
			</div>

			<div className="whats__previa">
				<p className="whats__previa-rotulo" id={`${id}-previa`}>
					Mensagem que vai abrir no WhatsApp
				</p>
				<p className="whats__balao" aria-labelledby={`${id}-previa`}>
					{mensagem}
				</p>
			</div>

			<a className="botao botao--claro whats__enviar" href={whatsappLink(mensagem)} target="_blank" rel="noreferrer">
				<TbBrandWhatsapp />
				Abrir conversa no WhatsApp
			</a>
		</form>
	);
};

export default WhatsappBuilder;
