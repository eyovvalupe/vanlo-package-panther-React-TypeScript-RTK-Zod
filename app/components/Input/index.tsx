import React from "react";

import './Input.scss';

type InputSize = 'small' | 'medium' | 'large';

type Props = {
  label?: string;
  required?: boolean;
  size?: InputSize;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>;

const Input = (props: Props) => {
  const { label, required, size = 'medium', className, ...inputProps } = props;

  const sizeClass = size !== 'medium' ? size : '';
  const inputClassName = [className, sizeClass].filter(Boolean).join(' ');

  return (
    <label>
      {label} {required && <span className='asterisk'>*</span>}
      <input
        {...inputProps}
        className={inputClassName}
      />
    </label>
  );
};

export default Input;
