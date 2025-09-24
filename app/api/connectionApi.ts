import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

export interface CreateConnectionRequest {
    credentials: object,
    shop: string,
    shop_connection: object
}

export interface CreateConnectionResponse {
    success: boolean,
    message: string,
    shop_connection: object,
}

export interface UpdateConnectionRequest {
    id: number,
    credentials: object,
    shop: string,
    shop_connection: object,
    internal: object,
    options: object
}

export interface UpdateConnectionResponse {
    success: boolean,
    message: string,
    shop_connection: object,
}

export interface DeleteConnectionResponse {
    success: boolean
}

export const connectionApi = createApi({
    reducerPath: 'connectionApi',
    baseQuery,
    endpoints: (builder) => ({
        getConnectionList: builder.mutation<Array<any>, void>({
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
            query: ({id, ...data}) => ({
                url: `/dashboard/shop_connections/${id}`,
                method: 'PATCH',
                body: data,
            }),
        }),
        deleteConnection: builder.mutation<DeleteConnectionResponse, any>({
            query: (id) => ({
                url: `/dashboard/shop_connections/${id}`,
                method: 'DELETE',
            }),
        }),
    }),
});

export const { 
    useGetConnectionListMutation,
    useCreateConnectionMutation,
    useUpdateConnectionMutation,
    useDeleteConnectionMutation,
 } = connectionApi;
