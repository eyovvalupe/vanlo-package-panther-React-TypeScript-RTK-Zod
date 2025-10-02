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

export interface CreateConnection {
  credentials: object;
  shop: string;
  shopConnection: object;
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
