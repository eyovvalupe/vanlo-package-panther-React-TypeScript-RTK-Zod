import { title } from 'radash';

import { Checkbox, Select, Flex } from 'components';
import type { ShipmentOptions } from 'types/shipment';

const MEDIA_MAIL = 'USPS.MEDIAMAIL,USPS.LIBRARYMAIL';

const DELIVERY_CONFIRMATIONS = [
  'NO_SIGNATURE',
  'SIGNATURE',
  'ADULT_SIGNATURE',
  'SIGNATURE_RESTRICTED',
  'ADULT_SIGNATURE_RESTRICTED',
].map((type) => ({
  label: title(type.toLowerCase()),
  value: type,
}));

type Props = {
  options: ShipmentOptions;
  onChange: (options: ShipmentOptions) => void;
  errorFor?: (field: string) => string | null;
};

const Extra = (props: Props) => {
  const { options } = props;

  const deliveryConfirmation = options.deliveryConfirmation || 'NO_SIGNATURE';
  const { specialRatesEligibility } = options;

  const onChange = (newOptions) => {
    props.onChange({ ...options, ...newOptions });
  };

  const handleChange = (name) => (event) => {
    const { value } = event.target;
    onChange({ [name]: value });
  };

  const toggleSpecialRatesEligibility = (event) => {
    const checked = event.target.checked;
    const newValue = checked ? MEDIA_MAIL : '';
    onChange({ specialRatesEligibility: newValue });
  };

  return (
    <Flex column>
      <Checkbox
        label="Signature Confirmation"
        checked={!!options.signatureConfirmation}
        onChange={(event) =>
          onChange({
            signatureConfirmation: event.target.checked ? 'ADULT_SIGNATURE' : undefined,
          })
        }
      />

      {options.signatureConfirmation && (
        <Select
          value={deliveryConfirmation}
          options={DELIVERY_CONFIRMATIONS}
          onChange={handleChange('deliveryConfirmation')}
        />
      )}

      <Checkbox
        label="Qualifies for Media Mail"
        checked={specialRatesEligibility === MEDIA_MAIL}
        onChange={toggleSpecialRatesEligibility}
        extra="Educational material only: books, music, or films (other products or any advertising prohibited)"
      />

      <Checkbox
        checked={specialRatesEligibility === MEDIA_MAIL}
        onChange={toggleSpecialRatesEligibility}
        label="Return Labels"
        extra="Create a Return Label"
      />

      <Checkbox
        checked={specialRatesEligibility === MEDIA_MAIL}
        onChange={toggleSpecialRatesEligibility}
        label="Irregular Package"
        extra={
          <>
            For unusual package types like tubes, wooden crates, tires, etc. <a href="">Learn more</a>
          </>
        }
      />
    </Flex>
  );
};

export default Extra;
