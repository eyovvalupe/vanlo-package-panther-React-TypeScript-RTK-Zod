import us_states from 'data/us_states';
import Select from 'components/Select';
import type { Props as SelectProps } from 'components/Select';

const options = us_states.map((country) => ({
  value: country.code,
  label: country.name,
}));

const UsStatesSelect = (props: SelectProps) => {
  return <Select {...props} options={options} />;
};

export default UsStatesSelect;
