import ReactSelect from 'react-select';
import type { ActionMeta } from 'react-select';

import clsx from 'clsx';

import './Select.scss';

export type Option = {
  value: string | number,
  label: string,
};

export type Props<T extends Option = Option> = {
  onChange:     (newValue: T | null, actionMeta: ActionMeta<T>) => void,
  name?:        string,
  tabIndex?:    number,
  value?:       string | number,
  label?:       string,
  options:      T[],
  error?:       string,
  placeholder?: string,
  components?:  any,
  styles?:      any, // Pass-through for react-select styles
  isClearable?: boolean, // Pass-through for react-select isClearable
};

const Select = <T extends Option = Option>(props: Props<T>) => {
  const {onChange, name, tabIndex, value, label, options, error, placeholder, ...rest} = props;

  const valueOption = options.find((option) => option.value === value);

  return <div className={clsx(error !== undefined && 'error')}>
    <label>
      {label}
      <ReactSelect
        options={options}
        name={name}
        value={valueOption}
        onChange={onChange}
        placeholder={placeholder || label}
        tabIndex={tabIndex}
        styles={props.styles}
        isClearable={props.isClearable}
        {...rest}
      />
    </label>
    {error !== undefined && <span className="error-message">{error}</span>}
  </div>;
};

export default Select;
