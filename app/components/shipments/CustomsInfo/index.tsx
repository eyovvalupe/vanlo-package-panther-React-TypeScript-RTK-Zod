import { Button, Checkbox, Input, Select, Flex, Grid } from 'components';
import { title } from 'radash';

import type { CustomsInfo } from 'types/shipment';

const Item = (props) => {
  const { item, errorFor } = props;

  const onChange =
    (name) =>
    ({ target: { value } }) => {
      props.onChange({ ...item, [name]: value });
    };

  const textbox = (name: string, label: string | undefined = undefined) => (
    <Input
      name={name}
      value={item[name]}
      onChange={onChange(name)}
      className="v-text"
      label={label || title(name)}
      placeholder={title(name)}
      error={errorFor && errorFor(name)}
    />
  );

  return (
    <Flex column>
      {textbox('description', 'Describe what you shipping')}
      <Flex>
        {textbox('quantity')}
        {textbox('value', 'Total Value in $')}
      </Flex>
      {textbox('weight')}
      <Flex>
        {textbox('hsTariffNumber')}
        {textbox('originCountry')}
      </Flex>
      {textbox('code')}
    </Flex>
  );
};

type Props = {
  customsInfo: CustomsInfo;
};

/* stateless, only relies on props */
const Customs = (props: Props) => {
  const { customsInfo, errorFor } = props;

  const onChange = (newCustomsInfo) => {
    props.onChange({ ...customsInfo, ...newCustomsInfo });
  };

  const customsItems = customsInfo.customsItems || [];
  const customsCertify = customsInfo.customsCertify || false;
  const contentsType = customsInfo.contentsType || 'merchandise';
  const restrictionType = customsInfo.restrictionType || 'none';
  const nonDeliveryOption = customsInfo.nonDeliveryOption || 'return';

  const contentsTypes = ['documents', 'gift', 'merchandise', 'returned_goods', 'sample', 'other'].map((type) => ({
    label: title(type),
    value: type,
  }));

  const restrictionTypes = ['none', 'quarantine', 'sanitary_phytosanitary_inspection', 'other'].map((type) => ({
    label: title(type),
    value: type,
  }));

  const nonDeliveryOptions = ['return', 'abandon'].map((type) => ({
    label: title(type),
    value: type,
  }));

  const handleChange = (name) => (event) => {
    const { value } = event.target;
    onChange({ [name]: value });
  };

  const renderTextbox = (name, tabindex = 0) => {
    const onEditChange = ({ target: { value } }) => {
      onChange({ [name]: value });
    };

    return (
      <Input
        name={name}
        value={customsInfo[name]}
        onChange={onEditChange}
        className="v-text"
        label={title(name)}
        placeholder={title(name)}
        tabIndex={tabindex}
        error={errorFor && errorFor(name)}
      />
    );
  };

  const toggleCustomsCertify = () => {
    onChange({ customsCertify: !customsCertify });
  };

  const addCustomsItem = () => {
    onChange({
      customsItems: [...customsInfo.customsItems, { id: Number(String(Math.random()).replace('0.', '')) }],
    });
  };

  const removeCustomsItem = (id) => () => {
    onChange({
      customsItems: customsItems.filter((item) => item.id !== id),
    });
  };

  const onItemChange = (item) => {
    const index = customsItems.findIndex((i) => i.id === item.id);
    const newItems = [...customsItems];
    newItems[index] = item;
    onChange({ customsItems: newItems });
  };

  const errorForItem = (index) => (field) => {
    // field     = decamelize(field);
    const key = `customs_items.${index}.${field}`;
    if (errorFor && errorFor(key)) {
      return errorFor(key);
    }
    return undefined;
  };

  const customsItemsList =
    customsItems &&
    customsItems.map((item, index) => (
      <div key={item.id} style={{ width: '100%' }}>
        <div
          style={{
            display: 'flex',
            gap: '1em',
            marginBottom: '10px',
            fontWeight: '600',
          }}
        >
          <span>Customs Line Item #{index + 1}</span>
          <Button plain red onClick={removeCustomsItem(item.id)}>
            Delete Item
          </Button>
        </div>
        <Item item={item} onChange={onItemChange} errorFor={errorForItem(index)} />
      </div>
    ));

  return (
    <>
      <Grid cols={2}>
        <Select
          label="Contents Type"
          value={contentsType}
          options={contentsTypes}
          onChange={handleChange('contentsType')}
        />

        <Select
          label="Restriction"
          value={restrictionType}
          options={restrictionTypes}
          onChange={handleChange('restrictionType')}
        />

        <Select
          label="Non-Delivery Action"
          value={nonDeliveryOption}
          options={nonDeliveryOptions}
          onChange={handleChange('nonDeliveryOption')}
        />

        {renderTextbox('contentsExplanation')}
        {renderTextbox('restrictionComments')}
        {renderTextbox('eelPfc')}

        {renderTextbox('customsSigner')}
      </Grid>
      <Checkbox
        onChange={toggleCustomsCertify}
        checked={customsCertify}
        label="I certify that the information provided is accurate."
      />
      {customsItemsList}
      <Button onClick={addCustomsItem} white>
        + Add Line Item
      </Button>
    </>
  );
};

export default Customs;
