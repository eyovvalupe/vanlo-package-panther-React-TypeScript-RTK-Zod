import { Outlet } from 'react-router';
import { Provider } from 'react-redux';
import { store } from './store';
import './styles/global.css';

const Root = () => (
  <Provider store={store}>
    <Outlet />
  </Provider>
);

export default Root;
