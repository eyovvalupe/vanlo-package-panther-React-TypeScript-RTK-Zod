import React from 'react';
import googleLogo from './google-logo.svg';
import './GoogleButton.scss';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

const GoogleButton = ({ className, style, ...rest }: Props) => {
  return (
    <button type="button" className={'google-button' + (className ? ' ' + className : '')} style={style} {...rest}>
      <img src={googleLogo} width={24} height={24} alt="Google" />
      <span className="google-button-label">Continue with Google</span>
    </button>
  );
};

export default GoogleButton;
