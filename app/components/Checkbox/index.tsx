import React, { forwardRef } from 'react';

import './Checkbox.scss';
import checkedIcon from './checked.svg';
import uncheckedIcon from './unchecked.svg';

interface Props {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  id?: string;
  className?: string;
  name?: string;
  extra?: React.ReactNode;
  // For react-hook-form compatibility
  onBlur?: () => void;
  value?: boolean;
}

const Checkbox = forwardRef<HTMLInputElement, Props>(
  ({ label, checked, onChange, disabled = false, id, className = '', name, extra, onBlur, value, ...rest }, ref) => {
    // Generate a unique ID if not provided for accessibility
    const checkboxId = id || `checkbox-${Math.random().toString(36).substring(2, 9)}`;

    // Use value from react-hook-form if available, otherwise use checked prop
    const isChecked = value !== undefined ? value : checked || false;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      onChange?.(event.target.checked, event);
    };

    return (
      <div className="checkbox">
        <label className={`${className} ${disabled ? 'checkbox--disabled' : ''}`.trim()}>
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
