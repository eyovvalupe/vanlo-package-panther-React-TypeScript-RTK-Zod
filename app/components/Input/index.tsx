import React, { forwardRef } from "react";

import './Input.scss';

type InputSize = 'small' | 'medium' | 'large';

type Props = {
  label?: string;
  required?: boolean;
  size?: InputSize;
  error?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>;

const Input = forwardRef<HTMLInputElement, Props>((props, ref) => {
  const { label, required, size = 'medium', className, error, ...inputProps } = props;

  const sizeClass = size !== 'medium' ? size : '';
  const errorClass = error ? 'error' : '';
  const inputClassName = [className, sizeClass, errorClass].filter(Boolean).join(' ');

  return (
    <label className={error ? 'has-error' : ''}>
      {label} {required && <span className='asterisk'>*</span>}
      <input
        {...inputProps}
        ref={ref}
        className={inputClassName}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${inputProps.id || inputProps.name}-error` : undefined}
      />
      {error && (
        <span
          className="error-message"
          id={`${inputProps.id || inputProps.name}-error`}
          role="alert"
        >
          {error}
        </span>
      )}
    </label>
  );
});

Input.displayName = 'Input';

export default Input;
