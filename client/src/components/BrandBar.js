import { useContext } from 'react';
import { Card, Row } from 'react-bootstrap';
import { observer } from 'mobx-react-lite';
import { Context } from '../context';

export const BrandBar = observer(() => {
	const { device } = useContext(Context);
	return (
		<Row className="d-flex">
			{device.brands.map((brand) => (
				<Card
					style={{
						cursor: 'pointer',
						flex: '0 0 auto',
						whiteSpace: 'nowrap',
						maxWidth: '150px',
						textAlign: 'center',
					}}
					key={brand.id}
					className="p-3"
					onClick={() => device.setSelectedBrand(brand)}
					border={brand.id === device.selectedBrand.id ? 'danger' : 'light'}
				>
					{brand.name}
				</Card>
			))}
		</Row>
	);
});
