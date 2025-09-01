import { useState } from 'react';

import { Button, Address, Title, Section, WarehouseSelect } from 'components';

import Parcel from 'components/shipments/Parcel';
import PackageSelect from 'components/shipments/PackageSelect';
import Options from 'components/shipments/Options';

const errorFor = (field) => () => null;

const New = () => {
  const [ fromAddress, setFromAddress ] = useState({});
  const [ parcel, setParcel ]           = useState({});
  const [ options, setOptions ]         = useState({});

  return <>
    <Title>Create Shipping Label</Title>
    <Section>
      <h2>Shipment Address</h2>
      <WarehouseSelect
        label="Ship From"
        onChange={(opt) => {
          if (opt?.warehouseAddress) {
            setFromAddress(opt.warehouseAddress);
          }
        }}
      />

      <h2>Recipient Address</h2>
      <Address
        address={fromAddress}
        errorFor={errorFor('fromAddress')}
        onChange={(newData) => setFromAddress((prev) => ({...prev, ...newData}))}
      />

      <h2>Package Details</h2>

      <label>
        Type of Packing
        <PackageSelect/>
      </label>

      <Parcel
        parcel={parcel}
        errorFor={errorFor('parcel')}
      />

      <h2>Additional Options</h2>
      <Options
        options={options}
        errorFor={errorFor('options')}
        onChange={(newData) => setOptions((prevState) => ({...prevState, ...newData}))}
      />

      <p>
        <Button>Create Shipment</Button>
      </p>
    </Section>
  </>;
};

export default New;
