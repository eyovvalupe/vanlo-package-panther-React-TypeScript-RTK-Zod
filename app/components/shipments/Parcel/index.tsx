import { title } from 'radash';
import Input from 'components/Input';
import Flex from 'components/Flex';

import type { Parcel } from 'types/shipment';

type Props = {
  parcel: Parcel;
  onChange: (parcel: Parcel) => void;
  errorFor: (field: string) => string | null;
};

type ParcelField = keyof Parcel;
type ParcelValue = Parcel[ParcelField];

const ParcelComponent = (props: Props) => {
  const { parcel, errorFor } = props;

  const onChange = (newParcel: Partial<Parcel>) => {
    props.onChange({ ...parcel, ...newParcel });
  };

  const renderTextbox = (name: ParcelField, suffix: string, tabindex = 0) => {
    const onEditChange = ({ target: { value } }: { target: { value: ParcelValue } }) => {
      onChange({ [name]: value });
    };

    return (
      <Input
        name={name}
        value={parcel[name]}
        onChange={onEditChange}
        label={title(name)}
        tabIndex={tabindex}
        error={errorFor(name)}
        suffix={suffix}
      />
    );
  };

  return (
    <Flex>
      {renderTextbox('length', 'in', 41)}
      {renderTextbox('width', 'in', 42)}
      {renderTextbox('height', 'in', 43)}
      {renderTextbox('weight', 'oz', 44)}
    </Flex>
  );
};

export default ParcelComponent;
