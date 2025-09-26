// CamelCase types for frontend use

export interface Address {
  id?: number;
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

export interface Parcel {
  id: number | undefined;
  predefinedPackage: string;
  weight: number | undefined;
  width: number | undefined;
  length: number | undefined;
  height: number | undefined;
}

export interface CustomsItem {
  id: number;
  value: string;
  weight: string;
  quantity: string;
  description: string;
  hsTariffNumber: string;
  code: string;
  originCountry: string;
}

export interface CustomsInfo {
  id?: number;
  contentsType: string;
  contentsExplanation?: string;
  customsCertify: boolean;
  eelPfc: string;
  nonDeliveryOption: string;
  restrictionComments?: string;
  restrictionType: string;
  customsItems: CustomsItem[];
}

export interface ShipmentOptions {
  labelFormat?: string;
  hazmat?: string;
  specialRatesEligibility?: string;
  carrierInsuranceAmount?: string;
  deliveryConfirmation?: string;
}

export interface Shipment {
  fromAddress: Address;
  toAddress: Address;
  returnAddress?: Address;
  parcel: Parcel;
  customsInfo?: CustomsInfo;
  options?: ShipmentOptions;
}
