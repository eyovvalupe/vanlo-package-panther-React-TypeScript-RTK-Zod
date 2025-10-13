import { useState } from 'react';
import { useCreateShipmentMutation } from 'api/shipmentApi';
import type { Shipment, Address, Parcel, CustomsInfo, ShipmentOptions } from 'types/shipment';
import type { WarehouseAddress } from 'types/warehouseAddress';

import { Button, Title, Checkbox, Section, WarehouseSelect, Flex } from 'components';
import AddressComponent from 'components/Address';

import ParcelComponent from 'components/shipments/Parcel';
import PackageSelect from 'components/shipments/PackageSelect';
import Options from 'components/shipments/Options';
import CustomsInfoComponent from 'components/shipments/CustomsInfo';
import Extra from 'components/shipments/Extra';

import genericErrorFor from './errorFor';
import arrowDown from './nav-arrow-down.svg';

const EMPTY_ADDRESS: Address = {
  name: '',
  company: '',
  street1: '',
  street2: '',
  city: '',
  state: '',
  zip: '',
  country: '',
  phone: '',
};

const DEFAULT_CUSTOMS_INFO: CustomsInfo = {
  customsCertify: false,
  contentsType: 'merchandise',
  restrictionType: 'none',
  nonDeliveryOption: 'return',
  eelPfc: 'NOEEI 30.37(a)',
  customsItems: [],
};

type Error = Record<string, never>;

const New = () => {
  const [fromAddress, setFromAddress] = useState<Address>(EMPTY_ADDRESS);
  const [toAddress, setToAddress] = useState<Address>(EMPTY_ADDRESS);
  const [returnAddress] = useState<Address | undefined>(undefined);
  const [parcel, setParcel] = useState<Parcel>({
    id: undefined,
    predefinedPackage: '',
    weight: undefined,
    width: undefined,
    length: undefined,
    height: undefined,
  });
  const [customsInfo, setCustomsInfo] = useState<CustomsInfo>(DEFAULT_CUSTOMS_INFO);
  const [options, setOptions] = useState<ShipmentOptions>({});

  const [errors, setErrors] = useState<Error[]>([]);

  const [extraServicesActive, setExtraServicesActive] = useState(false);

  const [createShipment, { isLoading }] = useCreateShipmentMutation();

  const errorFor = (nameRoot: string, name: string) => {
    return genericErrorFor(errors, nameRoot, name);
  };

  const onWarehouseChange = (warehouseAddress: WarehouseAddress | null) => {
    if (!warehouseAddress) {
      setFromAddress(EMPTY_ADDRESS);
      return;
    }
    setFromAddress({
      ...fromAddress,
      ...{
        name: warehouseAddress.name,
        street1: warehouseAddress.street1,
        street2: warehouseAddress.street2,
        city: warehouseAddress.city,
        phone: warehouseAddress.phone,
        zip: warehouseAddress.zip,
        state: warehouseAddress.state,
        company: warehouseAddress.company,
        id: warehouseAddress.id,
      },
    });
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const shipment: Shipment = {
      fromAddress,
      toAddress,
      returnAddress,
      parcel,
      customsInfo,
      options,
    };
    try {
      const result = await createShipment(shipment).unwrap();
      if (result.success) {
        // Redirect or show success
      } else {
        setErrors(result.message || []);
      }
    } catch {
      // Handle network/unexpected error
    }
  };

  return (
    <>
      <Title>Create Shipping Label</Title>
      <Section>
        <h2>Shipment Address</h2>

        <Flex>
          <WarehouseSelect
            label="Ship From"
            value={fromAddress.id}
            i
            onChange={(o) => onWarehouseChange(o && o.warehouseAddress)}
          />
        </Flex>

        <h2>Recipient Address</h2>
        <AddressComponent
          address={toAddress}
          errorFor={errorFor('toAddress')}
          onChange={(newData: Partial<Address>) => setToAddress((prev) => ({ ...prev, ...newData }))}
        />

        <h2>Package Details</h2>

        <Flex>
          <label>
            Type of Packing
            {/* TODO: Replace with correct value/onChange as required by PackageSelect */}
            <PackageSelect value={parcel.predefinedPackage} onChange={() => {}} />
          </label>
        </Flex>

        <ParcelComponent
          onChange={(newData) => setParcel((prevState) => ({ ...prevState, ...newData }))}
          parcel={parcel}
          errorFor={errorFor('parcel')}
        />

        <h2>Additional Options</h2>
        <Options
          options={options}
          errorFor={errorFor('options')}
          onChange={(newData: Partial<ShipmentOptions>) => setOptions((prevState) => ({ ...prevState, ...newData }))}
        />

        <Checkbox
          checked={!!customsInfo}
          onChange={() => setCustomsInfo(customsInfo ? null : DEFAULT_CUSTOMS_INFO)}
          label="Customs Form"
          extra="Required for International, Military APO/FPO, and U.S. Territories"
        />

        {customsInfo && (
          <CustomsInfoComponent
            customsInfo={customsInfo}
            onChange={(newData) => setCustomsInfo((prevState) => ({ ...prevState, ...newData }))}
            errorFor={errorFor('customs_info')}
          />
        )}

        <Button plain white className="activate-extra" onClick={() => setExtraServicesActive(!extraServicesActive)}>
          Activate Extra Services
          <img src={arrowDown} style={extraServicesActive ? { transform: 'rotate(180deg)' } : {}} />
        </Button>
        {extraServicesActive && (
          <Extra
            options={options}
            errorFor={errorFor('options')}
            onChange={(newData: Partial<ShipmentOptions>) => setOptions((prevState) => ({ ...prevState, ...newData }))}
          />
        )}

        <p>
          <Button submit onClick={save} disabled={isLoading}>
            {isLoading ? 'Getting Rates...' : 'Get Rates'}
          </Button>
        </p>
      </Section>
    </>
  );
};

export default New;
