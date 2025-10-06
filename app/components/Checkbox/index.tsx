import React, { forwardRef } from 'react';

import './Checkbox.scss';
import checkedIcon from './checked.svg';
import uncheckedIcon from './unchecked.svg';
import clsx from 'clsx';

interface Props {
  label?: string | React.ReactNode;
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
  name?: string;
  extra?: React.ReactNode;
  onBlur?: () => void;
  value?: boolean;
}

const Checkbox = forwardRef<HTMLInputElement, Props>(
  ({ label, checked, onChange, disabled = false, id, className = '', name, extra, onBlur, value, ...rest }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substring(2, 9)}`;

    const [localChecked, setLocalChecked] = React.useState(Boolean(value));
    const isChecked = checked !== undefined ? Boolean(checked) : localChecked;
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      if (checked === undefined) setLocalChecked(event.target.checked);
      onChange?.(event);
    };

    return (
      <div className="checkbox">
        <label className={clsx(className, { 'checkbox--disabled': disabled })} htmlFor={checkboxId}>
          <input
            type="checkbox"
            id={checkboxId}
            name={name}
            checked={isChecked}
            disabled={disabled}
            onChange={handleChange}
            onBlur={onBlur}
            ref={ref}
            {...rest}
            className="checkbox__input"
          />
          <span className="checkbox__icon" aria-hidden="true">
            <img src={isChecked ? checkedIcon : uncheckedIcon} alt="" />
          </span>
          {label && <span className="checkbox__label"> {label} </span>}
        </label>
        {extra && <small> {extra} </small>}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
