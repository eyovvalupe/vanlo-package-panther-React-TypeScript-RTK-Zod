import React, { useState, useRef, useEffect, forwardRef } from 'react';
import clsx from 'clsx';
import ArrowDown from 'assets/icons/ArrowDown.svg';
import './Selector.scss';

export interface SelectorOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface SelectorProps {
  options: SelectorOption[];
  value?: string | number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: () => void;
  error?: boolean;
  name?: string;
  id?: string;
  radius?: boolean;
  comment?: string;
}

const Selector = forwardRef<HTMLInputElement, SelectorProps>(
  (
    {
      options,
      value,
      placeholder = 'Select an option',
      disabled = false,
      className = '',
      onChange,
      onBlur,
      error = false,
      name,
      id,
      radius,
      comment = '',
      ...rest
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(value || options[0]?.value || '');
    const selectorRef = useRef<HTMLDivElement>(null);
    const hiddenInputRef = useRef<HTMLInputElement>(null);
    const selectedOption = options.find((option) => option.value === selectedValue);

    useEffect(() => {
      if (value) {
        setSelectedValue(value);
      }
    }, [value]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (selectorRef.current && !selectorRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleEscape);
      };
    }, [isOpen, onBlur]);

    const handleToggle = () => {
      if (!disabled) {
        setIsOpen(!isOpen);
      }
    };

    const handleOptionClick = (option: SelectorOption) => {
      if (!option.disabled) {
        setSelectedValue(option.value);

        // Create a synthetic event for react-hook-form compatibility
        const syntheticEvent = {
          target: {
            name: name || '',
            value: option.value,
          },
          currentTarget: {
            name: name || '',
            value: option.value,
          },
        } as React.ChangeEvent<HTMLInputElement>;

        onChange?.(syntheticEvent);
        setIsOpen(false);
        // onBlur?.();
      }
    };

    return (
      <div
        ref={selectorRef}
        className={clsx('custom-selector', className, {
          'custom-selector--open': isOpen,
          'custom-selector--disabled': disabled,
          'custom-selector--error': error,
        })}
      >
        {/* Hidden input for react-hook-form registration */}
        <input
          ref={ref || hiddenInputRef}
          type="hidden"
          name={name}
          id={id}
          value={selectedValue}
          onChange={() => {}}
          {...rest}
        />

        <div
          className={clsx('selector-trigger', className, {
            'custom-selector-radius': radius,
          })}
          onClick={handleToggle}
        >
          <span
            className={clsx('selector-value', {
              'selector-value--placeholder': !selectedOption,
            })}
          >
            {selectedOption ? selectedOption.label : placeholder}
            <span
              className={clsx('selector-value--comment', {
                'selector-visible': !!comment,
              })}
            >
              <br />
              {comment}
            </span>
          </span>
          <div className="selector-arrow">
            <img src={ArrowDown} alt="" />
          </div>
        </div>

        <div className={clsx('selector-dropdown', { 'selector-dropdown--open': isOpen })}>
          {options.map((option) => (
            <div
              key={option.value}
              className={clsx('selector-option', {
                'selector-option--selected': option.value === selectedValue,
                'selector-option--disabled': option.disabled,
              })}
              onClick={() => handleOptionClick(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      </div>
    );
  }
);

Selector.displayName = 'Selector';

export default Selector;
