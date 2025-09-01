import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

export type WarehouseAddressDto = {
  city?:          string;
  company?:       string;
  country?:       string;
  email?:         string;
  id:             number;
  phone?:         string;
  public_id:      string;
  residential?:   string;
  starred?:       boolean;
  state?:         string;
  street1?:       string;
  street2?:       string;
  verifications?: string;
  zip?:           string;
};

export type WarehouseAddress = WarehouseAddressDto & {
  fullAddress: string;
};

export const warehouseApi = createApi({
  reducerPath: 'warehouseApi',
  baseQuery,
  endpoints: (builder) => ({
    getWarehouseAddresses: builder.query<WarehouseAddress[], void>({
      query: () => 'addresses',
      // Transform API response: add fullAddress to each warehouse address
      transformResponse: (response: { warehouse_addresses: WarehouseAddressDto[] }) =>
        response.warehouse_addresses.map((wh) => ({
          ...wh,
          fullAddress: [wh.street1, wh.street2, wh.city, wh.state, wh.zip].filter((x) => x).join(', '),
        })),
    }),
  }),
});

export const { useGetWarehouseAddressesQuery } = warehouseApi;
