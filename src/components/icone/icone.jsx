import {
	TbBucket,
	TbBike,
	TbShovel,
	TbSeedling,
	TbRecycle,
	TbHome,
	TbBuildingFactory2,
	TbSchool,
	TbShoppingBag,
} from 'react-icons/tb';

const ICONES = {
	balde: TbBucket,
	bike: TbBike,
	pa: TbShovel,
	broto: TbSeedling,
	ciclo: TbRecycle,
	casa: TbHome,
	empresa: TbBuildingFactory2,
	escola: TbSchool,
	loja: TbShoppingBag,
};

const Icone = ({ nome, ...props }) => {
	const Componente = ICONES[nome];
	return Componente ? <Componente aria-hidden="true" focusable="false" {...props} /> : null;
};

export default Icone;
