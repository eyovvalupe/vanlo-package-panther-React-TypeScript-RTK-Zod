import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

import type { WarehouseAddress } from 'types/warehouseAddress';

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
  name?:          string;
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
          id: wh.id,
          publicId: wh.public_id,
          company: wh.company || '',
          city: wh.city || '',
          state: wh.state || '',
          zip: wh.zip || '',
          country: wh.country || '',
          phone: wh.phone || '',
          street1: wh.street1 || '',
          street2: wh.street2 || '',
          residential: wh.residential ? 'yes' : 'no',
          starred: wh.starred ? true : false,
          verifications: wh.verifications || '',
          email: wh.email || '',
          name: wh.name || '',
          fullAddress: [wh.street1, wh.street2, wh.city, wh.state, wh.zip].filter((x) => x).join(', '),
        })),
    }),
  }),
});

export const { useGetWarehouseAddressesQuery } = warehouseApi;
