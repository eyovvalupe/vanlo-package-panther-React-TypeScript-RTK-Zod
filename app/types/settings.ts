import type { GetCurrentUser } from './auth';

export interface UpdateSettings {
  labelSize?: string;
  labelFiletype?: string;
  packingLists?: string;
  spreadsheetExport?: string;
  addressCorrection?: string;
}

export interface ChangeUserInfoEmailPassword {
  email: string;
  password: string;
}

export interface ChangeUserInfoEmail {
  email: string;
}

export interface ChangeUserInfoName {
  firstName: string;
  lastName: string;
}

export type ChangeUserInfo = ChangeUserInfoEmailPassword | ChangeUserInfoName | ChangeUserInfoEmail;

export interface ChangeUserInfoRes {
  success: boolean;
  message: string;
  user: GetCurrentUser;
}

export interface CreateConnection {
  credentials: object;
  shop: string;
  options: {
    statusToImport: string;
  };
}

export interface UpdateConnection {
  id: number | undefined;
  credentials: object;
  shop: string;
  shopConnection: {
    credentials: object;
    internal: object;
    options: object;
    shop: string;
  };
  internal: object;
  options: object;
}

export interface DeleteConnection {
  id: number;
}

export interface UpdateShopList {
  shopList: Array<string>;
}

export type SettingType = 'boolean' | 'string' | 'integer';

export interface SettingOption {
  type: SettingType;
  value: string | number | boolean | null;
  options?: Array<string | number | [string, number]>;
}

export interface GetSettingsRes {
  notifyCustomer: SettingOption;
  notifySales: SettingOption;
  labelLayout: SettingOption;
  labelFormat: SettingOption;
  downloadPackingSlip: SettingOption;
  printerId: SettingOption;
  printLabelsWithSlips: SettingOption;
  rechargeThreshold: SettingOption;
  replenishmentAmount: SettingOption;
  primaryTopupMethodId: SettingOption;
  secondaryTopupMethodId: SettingOption;
  autoApprovePayouts: SettingOption;
  invoiceAutopayMethodId: SettingOption;
  externalPullAccountId: SettingOption;
  packingGift: SettingOption;
  spreadsheetExportFormat: SettingOption;
  automaticAddressCorrection: SettingOption;
}

export interface UpdateSettingsRes {
  success: boolean;
  message: string;
  settings: GetSettingsRes;
}
