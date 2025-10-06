import React, { forwardRef } from 'react';
import clsx from 'clsx';
import './Input.scss';

type InputSize = 'small' | 'medium' | 'large';

type Props = {
  size?: InputSize;
  error?: string;
  inputValue?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>;

const Input = forwardRef<HTMLInputElement, Props>((props, ref) => {
  const { size = 'medium', className, error, onInput, inputValue, value, ...inputProps } = props;

  const sizeClass = size;
  const errorClass = error ? 'error' : '';

  return (
    <input
      {...inputProps}
      ref={ref}
      className={clsx(className, sizeClass, errorClass)}
      aria-invalid={error ? 'true' : 'false'}
      aria-describedby={error ? `${inputProps.id || inputProps.name}-error` : undefined}
      value={inputValue ? inputValue : value}
      onInput={onInput}
    />
  );
});

Input.displayName = 'Input';

export default Input;
