export interface GetConnectionListRes {
  id: number;
  shop: string;
  credentials: {
    shop: string;
    domain: string;
    clientId: string;
    clientSecret: string;
    apiPath: string;
    accessToken: string;
    key: string;
    secret: string;
  };
  options: {
    statusToImport: string;
    rubberStamp1: string;
    rubberStamp2: string;
    rubberStamp3: string;
  };
  internal: Record<string, unknown>; // since it looks empty/flexible
  shopOrdersCount: number;
}

export interface CreateConnectionRes {
  success: boolean;
  message: string;
  shopConnection: GetConnectionListRes;
}

export interface UpdateConnectionRes {
  success: boolean;
  message: string;
}
