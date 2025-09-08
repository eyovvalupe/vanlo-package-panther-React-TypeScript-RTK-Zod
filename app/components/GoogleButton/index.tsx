import React from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import googleLogo from './google-logo.svg';
import LoadingSpinner from '../LoadingSpinner';
import './GoogleButton.scss';

interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

interface Props {
  onSuccess: (tokenResponse: TokenResponse) => void;
  onError?: () => void;
  loading?: boolean;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
}

const GoogleButton = ({ onSuccess, onError, loading, disabled, className, style }: Props) => {
  const login = useGoogleLogin({
    onSuccess: onSuccess,
    onError: onError || (() => console.log('Google Login Failed')),
  });

  return (
    <button
      type="button"
      className={'google-button' + (className ? ' ' + className : '') + (loading ? ' loading' : '')}
      style={style}
      disabled={disabled || loading}
      onClick={() => login()}
    >
      <span className="google-button-content">
        {loading && <LoadingSpinner size={24} className="google-button-spinner" />}
        {!loading && <img src={googleLogo} width={24} height={24} alt="Google" />}
        <span className="google-button-label">{loading ? 'Signing in...' : 'Continue with Google'}</span>
      </span>
    </button>
  );
};

export default GoogleButton;
