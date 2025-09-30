import { Provider } from 'react-redux';
import { store } from './store';
import Main from './main';

const Root = () => (
  <Provider store={store}>
    <Main />
  </Provider>
);

export default Root;
