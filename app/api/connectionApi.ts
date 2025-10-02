import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import type { CreateConnection, UpdateConnection, DeleteConnection, UpdateShopList } from 'types/settings';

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
  shop_connection: object;
}

export interface UpdateConnectionResponse {
  success: boolean;
  message: string;
  shop_connection: object;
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
    getConnectionList: builder.mutation<GetConnectionListResponse[], void>({
      query: () => ({
        url: '/dashboard/shop_connections',
        method: 'GET',
      }),
    }),
    createConnection: builder.mutation<CreateConnectionResponse, CreateConnection>({
      query: (data) => ({
        url: '/dashboard/shop_connections',
        method: 'POST',
        body: {
          shop: data.shop,
          credentials: data.credentials,
          shop_connection: data.shopConnection,
        },
      }),
    }),
    updateConnection: builder.mutation<UpdateConnectionResponse, UpdateConnection>({
      query: ({ id, ...data }) => ({
        url: `/dashboard/shop_connections/${id}`,
        method: 'PATCH',
        body: {
          credentials: data.credentials,
          internal: data.internal,
          options: data.options,
          shop: data.shop,
          shop_connection: {
            credentials: data.shopConnection.credentials,
            internal: data.shopConnection.internal,
            options: data.shopConnection.options,
            shop: data.shopConnection.shop,
          },
        },
      }),
    }),
    deleteConnection: builder.mutation<DeleteConnectionResponse, DeleteConnection>({
      query: ({ id }) => ({
        url: `/dashboard/shop_connections/${id}`,
        method: 'DELETE',
      }),
    }),
    getShopList: builder.mutation<UpdateShopListResponse, void>({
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
  useGetConnectionListMutation,
  useCreateConnectionMutation,
  useUpdateConnectionMutation,
  useDeleteConnectionMutation,
  useUpdateShopListMutation,
  useGetShopListMutation,
} = connectionApi;
