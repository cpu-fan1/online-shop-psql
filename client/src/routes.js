import { END_POINT } from './constants/endPoint';
import { Shop, Admin, Auth, Basket, DevicePage } from './pages';

export const authRoutes = [
	{
		path: END_POINT.ADMIN,
		Component: <Admin />,
	},
	{
		path: END_POINT.BASKET,
		Component: <Basket />,
	},
];

export const publicRoutes = [
	{
		path: END_POINT.SHOP,
		Component: <Shop />,
	},
	{
		path: END_POINT.LOGIN,
		Component: <Auth />,
	},
	{
		path: END_POINT.REGISTRATION,
		Component: <Auth />,
	},
	{
		path: END_POINT.DEVICE + '/:id',
		Component: <DevicePage />,
	},
];
