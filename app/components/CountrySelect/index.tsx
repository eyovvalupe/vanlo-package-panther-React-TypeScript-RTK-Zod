import countries from 'data/countries';
import Select from 'components/Select';
import type { Props as SelectProps } from 'components/Select';

const options = countries.map((country) => ({
  value: country.code,
  label: country.name,
}));

const CountrySelect = (props: SelectProps) => {
  return <Select {...props} options={options} />;
};

export default CountrySelect;
