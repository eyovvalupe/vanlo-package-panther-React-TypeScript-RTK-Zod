import { title } from 'radash';
import Input from 'components/Input';
import Flex from 'components/Flex';

const Parcel = (props) => {
  const { parcel, errorFor, extraDescription } = props;

  const onChange = (newParcel) => {
    props.onChange({ ...parcel, ...newParcel });
  }

  const handleChange = (name) => (event) => {
    const { value } = event.target;
    onChange({ [name]: value });
  }

  const renderTextbox = (name, suffix, tabindex = 0) => {
    const onEditChange = ({ target: { value } }) => {
      onChange({ [name]: value });
    }

    return (
      <Input
        name={name}
        value={parcel[name]}
        onChange={onEditChange}
        className="v-text"
        label={title(name)}
        tabindex={tabindex}
        error={errorFor(name)}
        suffix={suffix}
      />
    );
  }

  return <Flex>
    {renderTextbox('length', 'in', 41)}
    {renderTextbox('width', 'in', 42)}
    {renderTextbox('height', 'in', 43)}
    {renderTextbox('weight', 'oz', 44)}
  </Flex>
};

export default Parcel;
