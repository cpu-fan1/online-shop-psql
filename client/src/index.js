import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Context } from './context';
import UserStore from './store/userStore';
import DeviceStore from './store/DeviceStore';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
	<Context
		value={{
			user: new UserStore(),
			device: new DeviceStore(),
		}}
	>
		<React.StrictMode>
			<App />
		</React.StrictMode>
	</Context>,
);

reportWebVitals();
