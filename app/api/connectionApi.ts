import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

export interface ConnectionListResponse {
    connections: Array<any>;
}

export const connectionApi = createApi({
    reducerPath: 'connectionApi',
    baseQuery,
    endpoints: (builder) => ({
        getConnectionList: builder.mutation<ConnectionListResponse, void>({
            query: () => ({
                url: '/dashboard/shop_connections',
                method: 'GET',
            }),
        }),
    }),
});

export const { useGetConnectionListMutation } = connectionApi;
