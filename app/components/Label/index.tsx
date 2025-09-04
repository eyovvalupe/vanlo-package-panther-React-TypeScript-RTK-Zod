import React from 'react';
import './Label.scss';

export interface LabelProps {
  children: React.ReactNode;
  required?: boolean;
  error?: string;
  htmlFor?: string;
  className?: string;
}

const Label: React.FC<LabelProps> = ({
  children,
  required,
  error,
  htmlFor,
  className
}) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`${error ? 'has-error' : ''} ${className || ''}`}
    >
      {children} {required && <span>*</span>}
    </label>
  );
};

export default Label;
