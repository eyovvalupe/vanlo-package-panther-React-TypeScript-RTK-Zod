import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import type { CreateConnection, UpdateConnection, DeleteConnection, UpdateShopList } from 'types/settings';
import type { GetConnectionListRes, CreateConnectionRes, UpdateConnectionRes } from 'types/shopConnection';

export interface GetConnectionListResponse {
  id: number;
  shop: string;
  credentials: {
    shop: string;
    domain: string;
    client_id: string;
    client_secret: string;
    api_path: string;
    access_token: string;
    key: string;
    secret: string;
  };
  options: {
    status_to_import: string;
    rubber_stamp_1: string;
    rubber_stamp_2: string;
    rubber_stamp_3: string;
  };
  internal: Record<string, unknown>; // since it looks empty/flexible
  shop_orders_count: number;
}

export interface CreateConnectionResponse {
  success: boolean;
  message: string;
  shop_connection: GetConnectionListResponse;
}

export interface UpdateConnectionResponse {
  success: boolean;
  message: string;
  shop_connection: GetConnectionListResponse;
}

export interface DeleteConnectionResponse {
  success: boolean;
}

export interface UpdateShopListResponse {
  success: boolean;
  message: string;
  shop_list: Array<string>;
}

export const connectionApi = createApi({
  reducerPath: 'connectionApi',
  baseQuery,
  endpoints: (builder) => ({
    getConnectionList: builder.query<GetConnectionListRes[], void>({
      query: () => ({
        url: '/dashboard/shop_connections',
        method: 'GET',
      }),
      transformResponse: (res: GetConnectionListResponse[]) =>
        res.map((item) => ({
          id: item.id,
          shop: item.shop,
          credentials: {
            shop: item.credentials.shop,
            domain: item.credentials.domain,
            clientId: item.credentials.client_id,
            clientSecret: item.credentials.client_secret,
            apiPath: item.credentials.api_path,
            accessToken: item.credentials.access_token,
            key: item.credentials.key,
            secret: item.credentials.secret,
          },
          options: {
            statusToImport: item.options.status_to_import,
            rubberStamp1: item.options.rubber_stamp_1,
            rubberStamp2: item.options.rubber_stamp_2,
            rubberStamp3: item.options.rubber_stamp_3,
          },
          internal: item.internal,
          shopOrdersCount: item.shop_orders_count,
        })),
    }),
    createConnection: builder.mutation<CreateConnectionRes, CreateConnection>({
      query: (data) => ({
        url: '/dashboard/shop_connections',
        method: 'POST',
        body: {
          shop_connection: {
            shop: data.shop,
            credentials: data.credentials,
            options: {
              status_to_import: data.options.statusToImport,
            },
          },
        },
        transformResponse: (res: CreateConnectionResponse) => ({
          success: res.success,
          message: res.message,
          shopConnection: {
            id: res.shop_connection.id,
            shop: res.shop_connection.shop,
            credentials: {
              shop: res.shop_connection.credentials.shop,
              domain: res.shop_connection.credentials.domain,
              clientId: res.shop_connection.credentials.client_id,
              clientSecret: res.shop_connection.credentials.client_secret,
              apiPath: res.shop_connection.credentials.api_path,
              accessToken: res.shop_connection.credentials.access_token,
              key: res.shop_connection.credentials.key,
              secret: res.shop_connection.credentials.secret,
            },
            options: {
              statusToImport: res.shop_connection.options.status_to_import,
              rubberStamp1: res.shop_connection.options.rubber_stamp_1,
              rubberStamp2: res.shop_connection.options.rubber_stamp_2,
              rubberStamp3: res.shop_connection.options.rubber_stamp_3,
            },
          },
        }),
      }),
    }),
    updateConnection: builder.mutation<UpdateConnectionRes, UpdateConnection>({
      query: ({ id, ...data }) => ({
        url: `/dashboard/shop_connections/${id}`,
        method: 'PATCH',
        body: {
          shop_connection: {
            credentials: data.credentials,
            internal: data.internal,
            options: data.options,
            shop: data.shop,
          },
        },
      }),
      transformResponse: (res: UpdateConnectionResponse) => ({
        success: res.success,
        message: res.message,
      }),
    }),
    deleteConnection: builder.mutation<DeleteConnectionResponse, DeleteConnection>({
      query: ({ id }) => ({
        url: `/dashboard/shop_connections/${id}`,
        method: 'DELETE',
      }),
    }),
    getShopList: builder.query<UpdateShopListResponse, void>({
      query: () => ({
        url: '/dashboard/shop_connections/shop_list',
        method: 'GET',
      }),
    }),
    updateShopList: builder.mutation<UpdateShopListResponse, UpdateShopList>({
      query: (data) => ({
        url: '/dashboard/shop_connections/shop_list',
        method: 'POST',
        body: {
          shop_list: data.shopList,
        },
      }),
    }),
  }),
});

export const {
  useGetConnectionListQuery,
  useCreateConnectionMutation,
  useUpdateConnectionMutation,
  useDeleteConnectionMutation,
  useUpdateShopListMutation,
  useGetShopListQuery,
} = connectionApi;
