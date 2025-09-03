import Select from 'components/Select';
import { css } from '@emotion/css';
import type { StylesConfig, CSSObjectWithLabel } from 'react-select';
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
  getStyles: (key: string, props: React.ComponentProps<'div'>) => CSSObjectWithLabel;
  data: OptionType;
  innerRef: React.Ref<HTMLDivElement>;
  innerProps: React.HTMLAttributes<HTMLDivElement>;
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
// 'props' is not used, but is required by react-select Option signature. eslint-disable-line @typescript-eslint/no-unused-vars

type WarehouseSelectProps = {
  onChange: (value: OptionType | null) => void;
  label?: string;
  [key: string]: unknown;
};

const customStyles: StylesConfig<OptionType> = {
  control: (
    base: CSSObjectWithLabel
  ) => ({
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
    onChange={(option) => handleChange(option)}
    styles={customStyles}
    placeholder="Select warehouse"
    isClearable
    // @ts-expect-error: Option component custom typing does not match react-select's internal type expectations
        components={{ Option }}
    label={label}
    {...rest}
  /> ;
}

export default WarehouseSelect;
