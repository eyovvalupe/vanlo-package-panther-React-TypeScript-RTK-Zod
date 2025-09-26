import React, { createContext, useContext } from 'react';

import { title } from 'radash';

import Flex from 'components/Flex';

import CountrySelect from 'components/CountrySelect';
import UsStateSelect from 'components/UsStateSelect';
import Input from 'components/Input';

// import { usePlacesWidget } from "react-google-autocomplete";

// const GOOGLE_API_KEY = 'AIzaSyC53Tl8aukL_Utr2eEtSmPaphQv9gWNPpA';
/*
const parseGoogleAutocompleteAddress = (address_components) => {
  const componentForm = {
    street_number:               '',
    route:                       '',
    subpremise:                  '',
    locality:                    '', // City
    postal_code:                 '', // ZIP
    postal_code_suffix:          '', // ZIP+4
    administrative_area_level_1: '', // State
    country:                     ''
  };

  address_components.forEach(component => {
    const {types} = component;

    if (types.includes('street_number')) {
      componentForm.street_number = component.long_name;
    }
    if (types.includes('route')) {
      componentForm.route = component.long_name;
    }
    if (types.includes('subpremise')) {
      componentForm.subpremise = component.long_name;
    }
    if (types.includes('locality')) {
      componentForm.locality = component.long_name;
    }
    if (types.includes('postal_code')) {
      componentForm.postal_code = component.long_name;
    }
    if (types.includes('postal_code_suffix')) {
      componentForm.postal_code_suffix = component.long_name;
    }
    if (types.includes('administrative_area_level_1')) {
      componentForm.administrative_area_level_1 = component.short_name;
    }
    if (types.includes('country')) {
      componentForm.country = component.short_name;
    }
  });

  const street1   = [componentForm.street_number, componentForm.route].filter(Boolean).join(' ');
  const street2   = componentForm.subpremise ? `Apt ${componentForm.subpremise}` : '';
  const city      = componentForm.locality;
  const zip       = [componentForm.postal_code, componentForm.postal_code_suffix].filter(Boolean).join('-');
  const state     = componentForm.administrative_area_level_1;
  const {country} = componentForm;

  return { street1, street2, city, zip, state, country };
}
*/

type AddressType = {
  name: string;
  company: string;
  street1: string;
  street2: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
};

type AddressKey = keyof AddressType;

type Props = {
  address: AddressType;
  onChange: (newAddress: AddressType) => void;
  errorFor?: (fieldName: string) => string | null;
  hideCountry?: boolean;
  tabIndexStart?: number;
};

type ContextType = {
  address: AddressType;
  onChange: (newAddress: Partial<AddressType>) => void;
  tabIndexStart?: number;
  errorFor?: (fieldName: string) => string | null;
  ref?: React.Ref<HTMLInputElement>;
  required?: boolean;
};
const Context = createContext<ContextType | null>(null);

const Textbox = React.memo(function Textbox({
  name,
  tabIndex,
  ref,
  required,
  label,
}: Partial<ContextType> & {
  name: AddressKey;
  tabIndex?: number;
  label?: string | boolean;
}) {
  const ctx = useContext(Context);
  if (!ctx) return null;
  const { address, onChange, tabIndexStart, errorFor } = ctx;
  const onEditChange = ({ target: { value } }) => {
    onChange({ [name]: value });
  };
  return (
    <Input
      name={name}
      value={address[name]}
      onChange={onEditChange}
      label={label === false ? false : label || title(name)}
      placeholder={title(name)}
      tabIndex={Number(tabIndexStart) + Number(tabIndex)}
      error={errorFor && errorFor(name)}
      ref={ref}
      required={required}
    />
  );
});

const Address = (props: Props) => {
  const { errorFor, address, hideCountry, tabIndexStart } = props;

  const onChange = (newAddress: Partial<AddressType>) => {
    props.onChange({ ...address, ...newAddress });
  };

  const addressRef = null;
  /*
  const { ref: addressRef } = usePlacesWidget({
    apiKey:  GOOGLE_API_KEY,
    options: {types:                 ["address"],
      componentRestrictions: hideCountry ? { country: "us" } : undefined,
    },
    onPlaceSelected: (place) => {
      onChange({ ...address, ...parseGoogleAutocompleteAddress(place.address_components)});
    }
  })
  */

  return (
    <Context.Provider value={{ address, onChange, errorFor, tabIndexStart }}>
      <Flex column>
        <Flex>
          <Textbox name="email" tabIndex={9} />
          <Textbox name="phone" tabIndex={9} required />
        </Flex>

        <Flex>
          <Textbox name="name" tabIndex={9} required />
          <Textbox name="company" tabIndex={9} required />
        </Flex>

        <Flex>
          <Textbox name="street1" tabIndex={9} label="Address" ref={addressRef} required />
          <Textbox name="street2" tabIndex={9} label="Address Line 2 (optional)" />
        </Flex>

        <Flex>
          <Textbox name="city" tabIndex={9} />

          {address.country !== 'US' ? (
            <Textbox name="state" tabIndex={9} />
          ) : (
            <UsStateSelect
              name="state"
              tabIndex={9}
              value={address.state}
              onChange={(val) => onChange({ state: String(val.value) })}
              error={errorFor && errorFor('state')}
              label="State"
            />
          )}

          <Textbox name="zip" tabIndex={9} />
          {!hideCountry && (
            <CountrySelect
              name="country"
              tabIndex={10}
              value={address['country']}
              onChange={(val) => onChange({ country: String(val && val.value) })}
              label="Country"
            />
          )}
        </Flex>
      </Flex>
    </Context.Provider>
  );
};

export default Address;
