import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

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

export interface CreateConnectionRequest {
  credentials: object;
  shop: string;
  shop_connection: object;
}

export interface CreateConnectionResponse {
  success: boolean;
  message: string;
  shop_connection: object;
}

export interface UpdateConnectionRequest {
  id: number | undefined;
  credentials: object;
  shop: string;
  shop_connection: object;
  internal: object;
  options: object;
}

export interface UpdateConnectionResponse {
  success: boolean;
  message: string;
  shop_connection: object;
}

export interface DeleteConnectionResponse {
  success: boolean;
}

export interface DeleteConnectionResquest {
  id: number;
}

export interface UpdateShopListRequest {
  shop_list: Array<string>;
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
    createConnection: builder.mutation<CreateConnectionResponse, CreateConnectionRequest>({
      query: (data) => ({
        url: '/dashboard/shop_connections',
        method: 'POST',
        body: data,
      }),
    }),
    updateConnection: builder.mutation<UpdateConnectionResponse, UpdateConnectionRequest>({
      query: ({ id, ...data }) => ({
        url: `/dashboard/shop_connections/${id}`,
        method: 'PATCH',
        body: data,
      }),
    }),
    deleteConnection: builder.mutation<DeleteConnectionResponse, DeleteConnectionResquest>({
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
    updateShopList: builder.mutation<UpdateShopListResponse, UpdateShopListRequest>({
      query: (data) => ({
        url: '/dashboard/shop_connections/shop_list',
        method: 'POST',
        body: {
          shop_list: data.shop_list,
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
