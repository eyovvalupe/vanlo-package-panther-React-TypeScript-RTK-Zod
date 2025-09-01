import React from "react";

import './Input.scss';

type Props = {
  label?: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input = (props: Props) => {
  return <>
    <label>{props.label} {props.required && <span className='asterisk'>*</span>}<input {...props} /></label>
  </>;
};

export default Input;
