import Layout from './layout/Layout';
import { Provider } from 'react-redux';
import { store } from './store';

const Root = () => (
  <Provider store={store}>
    <Layout />
  </Provider>
);

export default Root;
