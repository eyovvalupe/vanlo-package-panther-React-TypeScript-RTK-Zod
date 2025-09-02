import React from "react";

import './Checkbox.scss';
import checkedIcon from './checked.svg';
import uncheckedIcon from './unchecked.svg';

interface Props {
  label?: string;
  checked: boolean;
  onChange: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
  name?: string;
  extra?: React.ReactNode;
}

const Checkbox = ({
  label,
  checked,
  onChange,
  disabled = false,
  id,
  className = '',
  name,
  extra,
  ...rest
}: Props) => {
  // Generate a unique ID if not provided for accessibility
  const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    onChange(event.target.checked, event);
  };

  return (<div className="checkbox">
    <label className={`${className} ${disabled ? 'checkbox--disabled' : ''}`.trim()}>
      <input
        type="checkbox"
        id={checkboxId}
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
        {...rest}
        className="checkbox__input"
      />
      <span className="checkbox__icon" aria-hidden="true">
        <img src={checked ? checkedIcon : uncheckedIcon} alt="" />
      </span>
      {label && ( <span className="checkbox__label"> {label} </span>)}
    </label>
    { extra && <small> {extra} </small> }
  </div>);
};

export default Checkbox;

