import ReactSelect from 'react-select';
import type { ActionMeta, StylesConfig } from 'react-select';
import clsx from 'clsx';

export type Option = {
  value: string | number;
  label: string;
};

export type Props<T extends Option = Option> = {
  onChange: (newValue: T | null, actionMeta: ActionMeta<T>) => void;
  name?: string;
  tabIndex?: number;
  value?: string | number;
  options: T[];
  error?: string;
  placeholder?: string;
  styles?: StylesConfig<T>; // Pass-through for react-select styles
  isClearable?: boolean; // Pass-through for react-select isClearable
  components?: React.ComponentProps<typeof ReactSelect>['components']; // Pass-through for react-select custom components
};

const Select = <T extends Option = Option>(props: Props<T>) => {
  const { onChange, name, tabIndex, value, options, placeholder, ...rest } = props;

  const valueOption = options.find((option) => option.value === value);

  return (
    <ReactSelect<T>
      options={options}
      name={name}
      value={valueOption}
      onChange={(newValue, actionMeta) => onChange(newValue as T | null, actionMeta as ActionMeta<T>)}
      placeholder={placeholder}
      tabIndex={tabIndex}
      styles={props.styles}
      isClearable={props.isClearable}
      components={{
        IndicatorSeparator: () => null,
          ...(props.components || {})
      }}
      className={clsx('custom-select')}
      classNames={{
        control: () => clsx('custom-select__control'),
        placeholder: () => 'custom-select__placeholder',
        input: () => 'custom-select__input',
        singleValue: () => 'custom-select__single-value',
        menu: () => 'custom-select__menu',
        option: () => 'custom-select__option',
        dropdownIndicator: () => 'custom-select__dropdown-indicator',
        clearIndicator: () => 'custom-select__clear-indicator',
      }}
      {...rest}
    />
  );
};

export default Select;
