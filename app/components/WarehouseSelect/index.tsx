import Select from 'components/Select';
import { css } from '@emotion/css';
import { useGetWarehouseAddressesQuery } from 'api/warehouseApi';
import type { WarehouseAddress } from 'types/warehouseAddress';
import React from 'react';

type OptionType = {
  value: string;
  label: string;
  fullAddress?: string;
  warehouseAddress: WarehouseAddress;
};

type OptionProps = {
  getStyles: (key: string, props: any) => any;
  data: OptionType;
  innerRef: React.Ref<any>;
  innerProps: any;
};

const Option = ({ getStyles, data, innerRef, innerProps, ...props }: OptionProps) => {
  return (
    <div
      ref={innerRef}
      className={css(getStyles('option', props))}
      {...innerProps}
    >
      <div>{data.label}</div>
      <div>{data.fullAddress}</div>
    </div>
  );
};

type WarehouseSelectProps = {
  onChange: (value: OptionType | null) => void;
  label?: string;
  [key: string]: any;
};

const customStyles = {
  control: (base: any) => ({
    ...base,
    height: 35,
    minHeight: 35
  })
};

const WarehouseSelect = ({onChange, label, ...rest}: WarehouseSelectProps) => {
  const { data: warehouseAddresses = [], isLoading } = useGetWarehouseAddressesQuery();

  const opts: OptionType[] = warehouseAddresses.map((address: WarehouseAddress) => ({
    value: address.publicId,
    label: (address.starred ? '★ ' : '') + (address.name + address.fullAddress),
    fullAddress:      address.name ? address.fullAddress : undefined,
    warehouseAddress: address
  }));

  if (isLoading || opts.length === 0) {
    return <></>;
  }

  // Adapting onChange to match Select's expected signature
  const handleChange = (value: OptionType | null) => {
    onChange(value);
  };

  return <Select
    options={opts}
    onChange={(option, _actionMeta) => handleChange(option)}
    styles={customStyles}
    placeholder="Select warehouse"
    isClearable
    components={{ Option }}
    label={label}
    {...rest}
  /> ;
}

export default WarehouseSelect;
