import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

import type { Shipment } from 'types/shipment';
import { deepCamelToSnake } from 'types/caseConversion';

// Types for Customs Item
export interface CustomsItemDto {
  id: number;
  value: string;
  weight: string;
  quantity: string;
  description: string;
  hs_tariff_number: string;
  code: string;
  origin_country: string;
}

// Types for Customs Info
export interface CustomsInfoDto {
  id: number;
  contents_type: string;
  contents_explanation: string;
  customs_certify: boolean;
  eel_pfc: string;
  non_delivery_option: string;
  restriction_comments: string;
  restriction_type: string;
  customs_items: CustomsItemDto[];
}

// Types for Address
export interface AddressDto {
  country: string;
  zip: string;
  [key: string]: any; // Allow additional address fields
}

// Types for Parcel
export interface ParcelDto {
  id: number;
  predefined_package: string;
  weight: number;
  width: number;
  length: number;
  height: number;
}

// Types for Options
export interface ShipmentOptionsDto {
  label_format?: string;
  hazmat?: string;
  special_rates_eligibility?: string;
  carrier_insurance_amount?: string;
  delivery_confirmation?: string;
  [key: string]: any;
}

export interface ShipmentPayloadDto {
  from_address: AddressDto;
  to_address: AddressDto;
  return_address?: AddressDto;
  parcel: ParcelDto;
  customs_info?: CustomsInfoDto;
  options?: ShipmentOptionsDto;
}

export type ShipmentResponse =
  | { success: true }
  | { success: false; message: object[] };

export const shipmentApi = createApi({
  reducerPath: 'shipmentApi',
  baseQuery,
  endpoints: (builder) => ({
    createShipment: builder.mutation<ShipmentResponse, Shipment>({
      query: (shipmentPayload) => ({
        url: '/shipments',
        method: 'POST',
        body: {
          shipment: {
            from_address: shipmentPayload.fromAddress,
            to_address: shipmentPayload.toAddress,
            return_address: shipmentPayload.returnAddress,
            parcel: deepCamelToSnake(shipmentPayload.parcel),
            customs_info: deepCamelToSnake(shipmentPayload.customsInfo),
            options: deepCamelToSnake(shipmentPayload.options),
          },
        },
      }),
    }),
  }),
});

export const { useCreateShipmentMutation } = shipmentApi;
