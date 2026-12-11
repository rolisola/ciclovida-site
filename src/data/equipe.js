import cartaoBruno from '../assets/img/team-bruno.jpg';
import cartaoPedro from '../assets/img/team-pedro.jpg';
import cartaoGabriel from '../assets/img/team-gabriel.jpg';
import cartaoMi from '../assets/img/team-mi.jpg';

// Cartões publicados pela Ciclo Vida no post "Quem somos?" (dezembro de 2025).
export const EQUIPE = [
	{
		id: 'bruno',
		nome: 'Bruno Garcia',
		papel: 'Membro fundador e idealizador',
		fatos: [
			'Educador ambiental',
			'Formado em Engenharia Ambiental e mestre em Ciências',
			'Coletivista',
			'Praticante de escalada',
			'Entusiasta da bicicleta',
		],
		cartao: cartaoBruno,
	},
	{
		id: 'pedro',
		nome: 'Pedro Urvaneja',
		papel: 'Coletor cooperado',
		fatos: [
			'Encarregado da segurança do trabalho na Ciclo Vida',
			'Pau pra toda obra',
			'Pai da Doutora, vira-lata caramela',
			'Cursando Direito',
			'Consciência e responsabilidade social',
		],
		cartao: cartaoPedro,
	},
	{
		id: 'gabriel',
		nome: 'Gabriel Zena',
		papel: 'Coletor e composteiro cooperado',
		fatos: ['Graduado em Biologia', 'Educador ambiental', 'Praticante de escalada', 'Vegetariano', 'Passeador profissional de pets'],
		cartao: cartaoGabriel,
	},
	{
		id: 'mi',
		nome: 'Mi Crespo',
		papel: 'Social media cooperada',
		fatos: [
			'Formada em Administração Hoteleira',
			'Confeiteira e cozinheira vegana',
			'Vegana pelos animais há 13 anos',
			'Tutora do Agostinho, Sol, Violeta, Neon e Pikachu',
			'Mãe do Francisco',
		],
		cartao: cartaoMi,
	},
];
