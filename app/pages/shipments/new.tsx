import { useState } from 'react';

import Address from '@/components/Address';
import Title from '@/components/Title';
import Section from '@/components/Section';
import WarehouseSelect from '@/components/WarehouseSelect';
import { Button } from '@/components';

const errorFor = (field) => null;

const New = () => {
  const [ fromAddress, setFromAddress ] = useState({});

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
      <p>
        <Button>Create Shipment</Button>
      </p>
    </Section>
  </>;
};

export default New;
