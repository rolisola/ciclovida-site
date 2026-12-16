import { Baloo_2, Barlow_Semi_Condensed } from 'next/font/google';
import Header from '../components/header/header';
import Footer from '../components/footer/footer';
import '../styles/base.css';

const baloo2 = Baloo_2({
	subsets: ['latin'],
	variable: '--font-baloo-2',
	display: 'swap',
});

const barlow = Barlow_Semi_Condensed({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
	variable: '--font-barlow-semi-condensed',
	display: 'swap',
});

export const viewport = {
	themeColor: '#0f3d32',
};

export const metadata = {
	metadataBase: new URL(
		process.env.NEXT_PUBLIC_SITE_URL ??
			(process.env.VERCEL_PROJECT_PRODUCTION_URL
				? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
				: 'http://localhost:3000'),
	),
	title: {
		default: 'Ciclo Vida | Compostagem e educação ambiental em Rio Claro/SP',
		template: '%s | Ciclo Vida',
	},
	description:
		'Ciclo Vida: coleta de resíduos orgânicos de bicicleta, pátio de compostagem e educação ambiental em Rio Claro/SP.',
	manifest: '/manifest.json',
	icons: {
		icon: '/favicon.svg',
	},
	openGraph: {
		title: 'Ciclo Vida | Compostagem e educação ambiental em Rio Claro/SP',
		description: 'Coletamos os resíduos orgânicos da sua casa de bicicleta e devolvemos adubo pra você.',
		images: ['/og-image.jpg'],
		locale: 'pt_BR',
		type: 'website',
	},
};

export default function RootLayout({ children }) {
	return (
		<html lang="pt-BR" className={`${baloo2.variable} ${barlow.variable}`}>
			<body>
				<a className="pular-conteudo" href="#conteudo">
					Pular para o conteúdo
				</a>
				<Header />
				<main id="conteudo">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
