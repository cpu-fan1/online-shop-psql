import { useContext } from 'react';
import { Context } from '../context';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink, useNavigate } from 'react-router-dom';
import { END_POINT } from '../constants/endPoint';
import { Button } from 'react-bootstrap';
import { observer } from 'mobx-react-lite';

export const NavBar = observer(() => {
	const { user } = useContext(Context);
	const navigate = useNavigate();

	const logout = () => {
		user.setUser({});
		user.setIsAuth(false);
	};

	return (
		<Navbar bg="dark" data-bs-theme="dark">
			<Container>
				<NavLink style={{ color: 'white' }} to={END_POINT.SHOP}>
					КупиДевайс
				</NavLink>
				{user.isAuth ? (
					<Nav className="ml-auto">
						<Button
							variant={'outline-light'}
							onClick={() => navigate(END_POINT.ADMIN)}
						>
							Админ панель
						</Button>
						<Button
							variant={'outline-light'}
							onClick={() => logout()}
							className="ms-2"
						>
							Выйти
						</Button>
					</Nav>
				) : (
					<Nav className="ml-auto">
						<Button
							variant={'outline-light'}
							onClick={() => navigate(END_POINT.LOGIN)}
						>
							Авторизация
						</Button>
					</Nav>
				)}
			</Container>
		</Navbar>
	);
});
