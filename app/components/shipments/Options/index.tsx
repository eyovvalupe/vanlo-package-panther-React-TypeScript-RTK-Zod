import React, { createContext, useContext } from 'react';

import { title } from 'radash';
import { Input, Checkbox, Select, Flex } from 'components';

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

const MEDIA_MAIL = "USPS.MEDIAMAIL,USPS.LIBRARYMAIL"

const HAZMAT = {
  "LIMITED_QUANTITY":               "Limited Quantity Ground Package",
  "AIR_ELIGIBLE_ETHANOL":           "Air Eligible Ethanol Package",
  "CLASS_1":                        "Class 1 - Toy Propellant/Safety Fuse Package",
  "CLASS_3":                        "Class 3 - Package",
  "CLASS_7":                        "Class 7 - Radioactive Materials Package",
  "CLASS_8_CORROSIVE":              "Class 8 - Corrosive Materials Package",
  "CLASS_8_WET_BATTERY":            "Class 8 - Nonspillable Wet Battery Package",
  "CLASS_9_NEW_LITHIUM_INDIVIDUAL": "Class 9 - Lithium Battery Marked - Ground Only Package",
  "CLASS_9_USED_LITHIUM":           "Class 9 - Lithium Battery - Returns Package",
  "CLASS_9_NEW_LITHIUM_DEVICE":     "Class 9 - Lithium batteries, marked package",
  "CLASS_9_DRY_ICE":                "Class 9 - Dry Ice Package",
  "CLASS_9_UNMARKED_LITHIUM":       "Class 9 - Lithium batteries, unmarked package",
  "CLASS_9_MAGNETIZED":             "Class 9 - Magnetized Materials Package",
  "DIVISION_4_1":                   "Division 4.1 - Mailable flammable solids and Safety Matches Package",
  "DIVISION_5_1":                   "Division 5.1 - Oxidizers Package",
  "DIVISION_5_2":                   "Division 5.2 - Organic Peroxides Package",
  "DIVISION_6_1":                   "Division 6.1 - Toxic Materials Package (with an LD50 of 50 mg/kg or less)",
  "DIVISION_6_2":                   "Division 6.2",
  "EXCEPTED_QUANTITY_PROVISION":    "Excepted Quantity Provision Package",
  "GROUND_ONLY":                    "Ground Only",
  "ID8000":                         "ID8000 Consumer Commodity Package",
  "LIGHTERS":                       "Lighters Package",
  "SMALL_QUANTITY_PROVISION":       "Small Quantity Provision Package",
}

// Context for Options state and handlers
const OptionsContext = createContext<any>(null);

// Moved to module scope, uses context for dependencies
const Textbox = React.memo(function Textbox({
  name,
  placeholder,
  tabIndex,
  label
}: {name: string; placeholder?: string; tabIndex?: number; label?: string | boolean}) {
  const ctx = useContext(OptionsContext);
  if (!ctx) return null;
  const { options, onChange, errorFor } = ctx;
  const onEditChange = ({ target: { value } }) => {
    onChange({ [name]: value });
  };
  return (
    <Input
      name={name}
      value={options[name]}
      onChange={onEditChange}
      label={label === false ? false : label || title(name)}
      placeholder={placeholder || title(name)}
      tabIndex={tabIndex}
      error={errorFor && errorFor(name)}
    />
  );
});

const Options = (props) => {
  const { options, errorFor } = props;

  const { hazmat } = options;

  const deliveryConfirmation        = options.deliveryConfirmation || 'NO_SIGNATURE';
  const { specialRatesEligibility } = options;

  const { carrierInsuranceAmount } = options;

  const onChange = (newOptions) => {
    props.onChange({ ...options, ...newOptions });
  }

  const handleChange = (name) => (event) => {
    const { value } = event.target;
    onChange({[name]: value});
  }

  const toggleSpecialRatesEligibility = (event) => {
    const checked  = event.target.value;
    const newValue = checked ? MEDIA_MAIL : "";
    onChange({ specialRatesEligibility: newValue });
  }

  const toggleHazmat = () => {
    if (!hazmat) {
      onChange({ hazmat: Object.keys(HAZMAT)[0] });
      return;
    }
    onChange({ hazmat: null });
  }

  const toggleInsurance = () => {
    if (carrierInsuranceAmount === undefined) {
      onChange({ carrierInsuranceAmount: 0 });
    } else {
      onChange({ carrierInsuranceAmount: undefined });
    }
  }

  return (
    <OptionsContext.Provider value={{ options, onChange, errorFor }}>
      <Flex column>

        <Flex gap="8px">
          <Checkbox
            checked={carrierInsuranceAmount !== undefined}
            onChange={toggleInsurance}
            label="Insurance"
          />
          <small>Enter the total value of your shipment to add coverage by InsureShield</small>
          <a href="#">View Pricing, Excluded Items, and Terms</a>
        </Flex>
        { carrierInsuranceAmount !== undefined && (
          <Textbox name="carrierInsuranceAmount" label="Declared Package Value ($)" />
        )}

        <Flex gap="8px">
          <Checkbox
            checked={!!hazmat}
            onChange={toggleHazmat}
            className="v-no-margin v-no-padding"
            label="Hazardous Materials"
          />
          <small>Perfume, nail polish, hair spray, dry ice, lithium batteries, firearms, lighters, fuels, etc.</small>
          <a href="#">Learn how to ship Hazardous Materials</a>
        </Flex>
        { hazmat && (
          <Select
            value={hazmat}
            options={Object.keys(HAZMAT).map((key) => ({ label: HAZMAT[key], value: key, }))}
            onChange={opt => onChange({ hazmat: opt.value })}
          />
        )}

        <Textbox name="printCustom1" />
        <Textbox name="printCustom2" />
        <Select
          label="UniUni Hub"
          value={options.hubId}
          className="v-select-small-no-border v-margin-bottom-3"
          options={[
            { value: 1, label: 'LAX Warehouse' },
            { value: 2, label: 'MIA Warehouse' },
            { value: 3, label: 'Chicago warehouse' },
            { value: 4, label: 'Dallas Warehouse' },
            { value: 12, label: 'Bay Area' },
            { value: 17, label: 'JFK Warehouse' },
            { value: 18, label: 'NJ Warehouse' },
            { value: 27, label: 'SEA Warehouse' },
            { value: 31, label: 'ATL Warehouse' },
            { value: 41, label: 'SLC Warehouse' },
            { value: 42, label: 'DEN Warehouse' },
          ]}
          onChange={handleChange('hubId')}
        />
        <Select
          label="Label Format"
          value={options.labelFormat}
          className="v-select-small-no-border v-margin-bottom-3"
          options={[
            { label: 'PDF', value: 'pdf' },
            { label: 'PNG', value: 'png' },
            { label: 'ZPL', value: 'zpl' },
          ]}
          onChange={handleChange('labelFormat')}
        />
        <Checkbox
          checked={specialRatesEligibility === MEDIA_MAIL}
          onChange={toggleSpecialRatesEligibility}
          className="v-no-margin v-no-padding"
          label="Qualifies for Media Mail"
        />
        <p className="v-text-label">Educational material only: books, music, or films (other products or any advertising prohibited)</p>
        <Select
          label="Delivery Confirmation"
          value={deliveryConfirmation}
          className="v-select-small-no-border v-margin-bottom-3 v-margin-top-2"
          options={DELIVERY_CONFIRMATIONS}
          onChange={handleChange('deliveryConfirmation')}
        />
      </Flex>
    </OptionsContext.Provider>
  );
};

export default Options;
