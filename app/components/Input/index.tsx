import React, { forwardRef } from 'react';

import './Input.scss';

type InputSize = 'small' | 'medium' | 'large';

type Props = {
  size?: InputSize;
  error?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>;

const Input = forwardRef<HTMLInputElement, Props>((props, ref) => {
  const { size = 'medium', className, error, ...inputProps } = props;

  const sizeClass = size !== 'medium' ? size : '';
  const errorClass = error ? 'error' : '';
  const inputClassName = [className, sizeClass, errorClass].filter(Boolean).join(' ');

  return (
    <input
      {...inputProps}
      ref={ref}
      className={inputClassName}
      aria-invalid={error ? 'true' : 'false'}
      aria-describedby={error ? `${inputProps.id || inputProps.name}-error` : undefined}
    />
  );
});

Input.displayName = 'Input';

export default Input;
