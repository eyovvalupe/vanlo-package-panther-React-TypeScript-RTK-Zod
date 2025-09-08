import React, { forwardRef } from 'react';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import './PhoneNumberInput.scss';

interface Props {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  size?: 'small' | 'medium' | 'large';
  name?: string;
  error?: string;
  defaultCountry?: string;
}

const PhoneNumberInput = forwardRef<HTMLInputElement, Props>(
  (
    {
      value = '',
      onChange,
      onBlur,
      placeholder = 'Enter phone number',
      disabled = false,
      className = '',
      size = 'medium',
      name,
      error,
      defaultCountry = 'us',
    },
    ref
  ) => {
    const getInputHeight = () => {
      switch (size) {
        case 'small':
          return '36px';
        case 'large':
          return '50px';
        default:
          return '40px';
      }
    };

    const getFontSize = () => {
      switch (size) {
        case 'small':
          return '14px';
        case 'large':
          return '16px';
        default:
          return '15px';
      }
    };

    const height = getInputHeight();
    const fontSize = getFontSize();

    return (
      <div className={`phone-number-input-wrapper ${className} ${size} ${error ? 'error' : ''}`}>
        <PhoneInput
          defaultCountry={defaultCountry}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          name={name}
          inputProps={{
            ref: ref,
          }}
          inputStyle={{
            width: '100%',
            height: height,
            fontSize: fontSize,
            border: '1px solid #e5e7ea',
            borderRadius: '8px',
            paddingLeft: '60px',
            fontFamily: 'Inter, sans-serif',
          }}
          countrySelectorStyleProps={{
            buttonStyle: {
              border: '1px solid #e5e7ea',
              borderRadius: '8px 0 0 8px',
              height: height,
              backgroundColor: '#f9fafb',
              borderRight: 'none',
            },
            dropdownStyleProps: {
              style: {
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                border: '1px solid #d1d5db',
                zIndex: 1000,
              },
            },
          }}
        />
        {error && <div className="error-message">{error}</div>}
      </div>
    );
  }
);

PhoneNumberInput.displayName = 'PhoneNumberInput';

export default PhoneNumberInput;
