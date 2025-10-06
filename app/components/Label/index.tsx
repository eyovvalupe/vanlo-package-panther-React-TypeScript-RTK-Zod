import React from 'react';
import './Label.scss';
import clsx from 'clsx';

export interface LabelProps {
  children: React.ReactNode;
  required?: boolean;
  error?: string;
  htmlFor?: string;
  className?: string;
}

const Label: React.FC<LabelProps> = ({ children, required, error, htmlFor, className }) => {
  return (
    <label htmlFor={htmlFor} className={clsx(className, { 'has-error': error })}>
      {children} {required && <span>*</span>}
    </label>
  );
};

export default Label;
