export type WarehouseAddress = {
  id:             number;
  fullAddress:    string;
  publicId:       string;
  city?:          string;
  company?:       string;
  country?:       string;
  email?:         string;
  phone?:         string;
  residential?:   string;
  starred?:       boolean;
  state?:         string;
  street1?:       string;
  street2?:       string;
  verifications?: string;
  zip?:           string;
  name?:          string;
};
