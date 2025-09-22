import { Outlet } from 'react-router';
import { Provider } from 'react-redux';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import './styles/global.css';

const Root = () => (
  <Provider store={store}>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ''}>
      <Outlet />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 5000,
          style: {
            background: 'white',
            color: '#1f2937',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            padding: '16px',
            fontSize: '14px',
            fontWeight: '500',
            maxWidth: '480px',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: 'white',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: 'white',
            },
          },
        }}
      />
    </GoogleOAuthProvider>
  </Provider>
);

export default Root;
