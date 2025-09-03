import MainLayout from './layout/main';
import { Provider } from 'react-redux';
import { store } from './store';

const Root = () => (
  <Provider store={store}>
    <MainLayout />
  </Provider>
);

export default Root;
