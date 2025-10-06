import { useEffect, useRef, useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { Outlet, Navigate, useLocation } from 'react-router';
import { useGetCurrentUserQuery, useVerifyEmailMutation } from 'api/authApi';
import { GoogleOAuthProvider } from '@react-oauth/google';
import LoadingSpinner from 'components/LoadingSpinner';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { NotificationProvider } from 'components';
import type { RootState } from 'store';
import './styles/global.css';

const Main = () => {
  const hasInitialized = useRef(false);
  const confirmationTokenProcessed = useRef(false);
  const token = useSelector((state: RootState) => state.auth.token);
  const location = useLocation();
  const { refetch: getCurrentUser } = useGetCurrentUserQuery();
  const [verifyEmail] = useVerifyEmailMutation();
  const [loaded, setLoaded] = useState<{ [key: string]: boolean }>({});

  const initializeState = useCallback(() => {
    getCurrentUser()
      .unwrap()
      .then(() => {
        setLoaded((prev) => ({ ...prev, getCurrentUser: true }));
      });
  }, [getCurrentUser]);

  // Handle confirmation token from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const confirmationToken = params.get('confirmation_token');

    if (confirmationToken && !confirmationTokenProcessed.current) {
      confirmationTokenProcessed.current = true;

      const handleEmailVerification = async () => {
        try {
          const result = await verifyEmail({ confirmationToken: confirmationToken }).unwrap();

          if (result.success) {
            toast.success(result.message || 'Email verified successfully!');
          } else {
            toast.error(result.message || 'Email verification failed');
          }

          // Remove the confirmation_token from URL after processing
          const newUrl = new URL(window.location.href);
          newUrl.searchParams.delete('confirmation_token');
          window.history.replaceState({}, '', newUrl.toString());
        } catch (error) {
          console.error('Email verification failed:', error);
          toast.error('Email verification failed. Please try again.');
        }
      };

      handleEmailVerification();
      initializeState();
    }
  }, [verifyEmail, initializeState]);

  useEffect(() => {
    if (!hasInitialized.current && token) {
      hasInitialized.current = true;
      initializeState();
    }
  }, [token, initializeState]);

  const allApisLoaded = !token || loaded.getCurrentUser;

  // Redirect to login if no token and on root path
  if (!token && location.pathname === '/') {
    return <Navigate to="/login" replace />;
  }

  const mainField = (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ''}>
      <NotificationProvider>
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
      </NotificationProvider>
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
