import { Card, Col, Image } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import star from '../assets/star.png';
import { END_POINT } from '../constants/endPoint';

export const DeviceItem = ({ device }) => {
	const navigate = useNavigate();
	return (
		<Col
			md={3}
			className="d-flex mt-3"
			onClick={() => navigate(END_POINT.DEVICE + '/' + device.id)}
		>
			<Card style={{ width: 150, cursor: 'pointer' }} border={'light'}>
				<Image
					width={150}
					height={150}
					src={process.env.REACT_APP_API_URL + device.img}
				/>
				<div className="mt-1 text-black-50 d-flex justify-content-between align-items-center">
					<div>Samsung...</div>
					<div className="d-flex align-items-center">
						<div>{device.rating}</div>
						<Image width={18} height={18} src={star} />
					</div>
				</div>
				<div>{device.name}</div>
			</Card>
		</Col>
	);
};
