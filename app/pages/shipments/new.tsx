import { useState } from 'react';
import { useCreateShipmentMutation } from 'api/shipmentApi';
import type { Shipment, Address, Parcel, CustomsInfo, ShipmentOptions } from 'types/shipment';
import { toBackendShipmentRequest } from 'types/shipmentConversion';

import { Button, Title, Section, WarehouseSelect } from 'components';
import AddressComponent from 'components/Address';

import ParcelComponent from 'components/shipments/Parcel';
import PackageSelect from 'components/shipments/PackageSelect';
import Options from 'components/shipments/Options';

const errorFor = (_field: string) => () => null;

const New = () => {
  // Use stricter typing if possible; fallback to any for initial integration
  const [fromAddress, setFromAddress] = useState<Address>({ name: '', company: '', street1: '', street2: '', city: '', state: '', zip: '', country: '', phone: '' });
  const [toAddress] = useState<Address>({ name: '', company: '', street1: '', street2: '', city: '', state: '', zip: '', country: '', phone: '' });
  const [returnAddress] = useState<Address>({ name: '', company: '', street1: '', street2: '', city: '', state: '', zip: '', country: '', phone: '' });
  const [parcel] = useState<Parcel>({ id: 0, predefinedPackage: '', weight: 0, width: 0, length: 0, height: 0 });
  const [customsInfo] = useState<CustomsInfo | undefined>(undefined);
  const [options, setOptions] = useState<ShipmentOptions>({});

  const [createShipment, { isLoading }] = useCreateShipmentMutation();

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const shipment: Shipment = {
      fromAddress,
      toAddress,
      returnAddress,
      parcel,
      customsInfo,
      options
    };
    try {
      const result = await createShipment(shipment).unwrap();
      if (result.success) {
        // Redirect or show success
      } else {
        // Handle validation errors
      }
    } catch {
      // Handle network/unexpected error
    }
  };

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
      <AddressComponent
        address={fromAddress}
        errorFor={errorFor('fromAddress')}
        onChange={(newData: Partial<Address>) => setFromAddress((prev) => ({ ...prev, ...newData }))}
      />

      <h2>Package Details</h2>

      <label>
        Type of Packing
        {/* TODO: Replace with correct value/onChange as required by PackageSelect */}
        <PackageSelect value={parcel.predefinedPackage} onChange={() => {}} />
      </label>

      <ParcelComponent
        parcel={parcel}
        errorFor={errorFor('parcel')}
      />

      <h2>Additional Options</h2>
      <Options
        options={options}
        errorFor={errorFor('options')}
        onChange={(newData: Partial<ShipmentOptions>) => setOptions((prevState) => ({ ...prevState, ...newData }))}
      />

      <p>
        <Button onClick={save} disabled={isLoading}>
          {isLoading ? 'Creating...' : 'Create Shipment'}
        </Button>
      </p>
    </Section>
  </>;
};

export default New;
