import { Outlet } from 'react-router';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Toaster } from 'react-hot-toast';
import './styles/global.css';
import { useGetCurrentUserMutation, useGetSettingsMutation } from 'api/authApi';
import { useGetConnectionListMutation, useGetShopListMutation } from 'api/connectionApi';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import LoadingSpinner from 'components/LoadingSpinner';

const Main = () => {
  const hasInitialized = useRef(false);
  const token = useSelector((state: RootState) => state.auth.token);
  const [getCurrentUser] = useGetCurrentUserMutation();
  const [getConnectionList] = useGetConnectionListMutation();
  const [getSettings] = useGetSettingsMutation();
  const [getShopList] = useGetShopListMutation();
  const [loaded, setLoaded] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    if (!hasInitialized.current && token) {
      hasInitialized.current = true;

      getCurrentUser()
        .unwrap()
        .then(() => {
          setLoaded((prev) => ({ ...prev, getCurrentUser: true }));
        });
      getConnectionList()
        .unwrap()
        .then(() => {
          setLoaded((prev) => ({ ...prev, getConnectionList: true }));
        });
      getSettings()
        .unwrap()
        .then(() => {
          setLoaded((prev) => ({ ...prev, getSettings: true }));
        });
      getShopList()
        .unwrap()
        .then(() => {
          setLoaded((prev) => ({ ...prev, getShopList: true }));
        });
    }
  }, [token, getCurrentUser, getConnectionList, getSettings, getShopList]);

  const allApisLoaded = loaded.getCurrentUser && loaded.getConnectionList && loaded.getSettings && loaded.getShopList;

  const mainField = (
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
  );

  const loadingField = (
    <div className="app-loading">
      <div className="loading-content">
        <div className="loading-logo">
          <LoadingSpinner size={48} />
        </div>
        <h2 className="loading-title">Loading...</h2>
        <div className="loading-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${(Object.keys(loaded).length / 4) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return allApisLoaded ? mainField : loadingField;
};

export default Main;
