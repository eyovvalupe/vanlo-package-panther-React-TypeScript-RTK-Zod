import ReactSelect from 'react-select';
import type { ActionMeta, StylesConfig } from 'react-select';

export type Option = {
  value: string | number,
  label: string,
};

export type Props<T extends Option = Option> = {
  onChange:     (newValue: T | null, actionMeta: ActionMeta<T>) => void,
  name?:        string,
  tabIndex?:    number,
  value?:       string | number,
  options:      T[],
  error?:       string,
  placeholder?: string,
  styles?:      StylesConfig<T>, // Pass-through for react-select styles
  isClearable?: boolean, // Pass-through for react-select isClearable
  components?: React.ComponentProps<typeof ReactSelect>['components']; // Pass-through for react-select custom components
};

const Select = <T extends Option = Option>(props: Props<T>) => {
  const {onChange, name, tabIndex, value, options, placeholder, ...rest} = props;

  const valueOption = options.find((option) => option.value === value);

  return (
    <ReactSelect
      options={options}
      name={name}
      value={valueOption}
      onChange={(newValue, actionMeta) => onChange(newValue as T | null, actionMeta as ActionMeta<T>)}
      placeholder={placeholder}
      tabIndex={tabIndex}
      styles={props.styles}
      isClearable={props.isClearable}
      components={props.components}
      {...rest}
    />
  );
};

export default Select;
