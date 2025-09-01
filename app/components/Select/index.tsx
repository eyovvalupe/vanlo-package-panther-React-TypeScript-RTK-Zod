import ReactSelect from 'react-select';
import type { ActionMeta } from 'react-select';

import clsx from 'clsx';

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

  return <div className={clsx('v-input', error !== undefined && 'v-error')}>
    {label && <label className="v-text-label">{label}</label>}
    <div className="v-input-row v-full-width">
      <ReactSelect
        options={options}
        name={name}
        value={valueOption}
        className="v-select-small-no-border"
        onChange={onChange}
        placeholder={placeholder || label}
        tabIndex={tabIndex}
        styles={props.styles}
        isClearable={props.isClearable}
        {...rest}
      />
    </div>
    {error !== undefined && <span className="v-error-message">{error}</span>}
  </div>;
};

export default Select;
