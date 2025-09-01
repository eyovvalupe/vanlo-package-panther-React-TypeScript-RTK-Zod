import React from 'react';

import Flex from '@/components/Flex';

import CountrySelect from '@/components/CountrySelect';
import UsStateSelect from '@/components/UsStateSelect';
import Input from '@/components/Input';

// import { usePlacesWidget } from "react-google-autocomplete";

const GOOGLE_API_KEY = 'AIzaSyC53Tl8aukL_Utr2eEtSmPaphQv9gWNPpA';

const startCase = (str: string) => (str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' '));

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
}

type AddressKey = keyof AddressType;
type AddressValue<K extends AddressKey> = AddressType[K];

type Props = {
  address: AddressType;
  onChange: (newAddress: AddressType) => void;
  errorFor?: (fieldName: string) => string | null;
  hideCountry?: boolean;
  tabIndexStart?: number;
}

const Address = (props: Props) => {
  const { errorFor, address, hideCountry, tabIndexStart } = props;

  const onChange = (newAddress: Partial<AddressType>) => {
    props.onChange({ ...address, ...newAddress });
  }

  const onEditChange = <K extends AddressKey>(name: K) => (e: { target: { value: AddressValue<K> } }) => {
    onChange({[name]: e.target.value});
  }

  const renderTextbox = (
    name: AddressKey,
    tabIndex = 0,
    options: { required?: boolean, ref?: React.Ref<any> } = {}
  ) => {
    return (
      <Input
        name={name}
        value={address[name]}
        onChange={onEditChange(name)}
        label={startCase(name)}
        placeholder={startCase(name)}
        tabIndex={tabIndexStart + tabIndex}
        error={errorFor && errorFor(name)}
        ref={options.ref}
        required={options.required}
      />
    );
  };

  const renderCountrySelect = (tabIndex = 0) => {
    const name  = 'country';

    const value = address[ name ];

    const label = startCase(name)

    return <CountrySelect
      name={name}
      tabIndex={tabIndex}
      value={value}
      onChange={(val) => onChange({[name]: String(val && val.value)})}
      label={label}
    />
  };

    const renderStateSelect = (name: AddressKey, tabIndex = 0) => {
    const { country } = address
    const value       = address[ name ];

    if (country !== 'US') {
      return renderTextbox(name, tabIndex);
    }

    const label = startCase(name)

    return <UsStateSelect
      name={name}
      tabIndex={tabIndex}
      value={value}
      onChange={(val) => onChange({[name]: val.value})}
      label={label}
      error={errorFor && errorFor(name)}
    />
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

  return (<>
    <Flex column>
      <Flex>
        {renderTextbox('email', 9, { required: true })}
        {renderTextbox('phone', 9, { required: true })}
      </Flex>
      <Flex>
        {renderTextbox('name', 1)}
        {renderTextbox('company', 6)}
      </Flex>

      <Flex>
        {renderTextbox('street1', 2, { ref: addressRef })}
        {renderTextbox('street2', 7)}
      </Flex>

      <Flex>
        {renderTextbox('city', 3)}
        {renderStateSelect('state', 4)}

        {renderTextbox('zip', 8)}
        {!hideCountry && (
          <Flex>{renderCountrySelect( 5)}</Flex>
        )}
      </Flex>

    </Flex>
  </>);
};

export default Address;
