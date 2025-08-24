import { useState, useContext } from 'react';
import { Button, Card, Col, Container, Form, FormControl, Row } from 'react-bootstrap';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { END_POINT } from '../constants/endPoint';
import { registration, login } from '../http/userAPI';
import { observer } from 'mobx-react-lite';
import { Context } from '../context';

export const Auth = observer(() => {
	const location = useLocation();
	const navigate = useNavigate();
	const isLogin = location.pathname === END_POINT.LOGIN;
	const { user } = useContext(Context);

	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');

	const click = async () => {
		try {
			let data;
			if (isLogin) {
				data = await login(email, password);
			} else {
				data = await registration(email, password);
			}
			user.setUser(user);
			user.setIsAuth(true);
			navigate(END_POINT.SHOP);
		} catch (err) {
			alert(err.response.data.message);
		}
	};

	return (
		<Container
			className="d-flex justify-content-center align-items-center"
			style={{ height: window.innerHeight - 54 }}
		>
			<Card style={{ width: 600 }} className="p-5">
				<h2 className="m-auto">{isLogin ? 'Авторизация' : 'Регистрация'}</h2>
				<Form className="d-flex flex-column">
					<FormControl
						className="mt-4"
						placeholder="Введите ваш email..."
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<FormControl
						className="mt-4"
						placeholder="Введите ваш пароль..."
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						type="password"
					/>
					<Row className="d-flex justify-content-between align-items-center mt-4">
						{isLogin ? (
							<Col className="">
								Нет аккаунта?{' '}
								<NavLink to={END_POINT.REGISTRATION}>
									Зарегистрируйтесь!
								</NavLink>
							</Col>
						) : (
							<Col>
								Есть аккаунт?{' '}
								<NavLink to={END_POINT.LOGIN}>Войдите!</NavLink>
							</Col>
						)}
						<Col xs="auto">
							<Button onClick={click} variant={'outline-success'}>
								{isLogin ? 'Войти' : 'Регистрация'}
							</Button>
						</Col>
					</Row>
				</Form>
			</Card>
		</Container>
	);
});
