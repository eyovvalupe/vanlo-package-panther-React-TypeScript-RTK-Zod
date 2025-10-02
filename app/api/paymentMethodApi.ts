// services/paymentMethodsApi.ts
import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import type { CreatePaymentMethod, CreatePaymentMethodResponse, LinkTokenResponse } from 'types/payment';

// Raw API response (snake_case)
export interface CreatePaymentMethodApiResponse {
  success: boolean;
  message: string;
  payment_method: {
    id: number;
    created_at: string;
    card_type: string;
    // add more fields if your API returns them
  };
}

// Raw API response (snake_case)
export interface LinkTokenApiResponse {
  link_token: string;
  user: object;
  client_name: string;
  products: Array<string>;
  country_codes: Array<string>;
  language: string;
}

export const paymentMethodsApi = createApi({
  reducerPath: 'paymentMethodsApi',
  baseQuery,
  tagTypes: ['PaymentMethod'],

  endpoints: (builder) => ({
    createPaymentMethod: builder.mutation<CreatePaymentMethodResponse, CreatePaymentMethod>({
      query: (data) => {
        const { paymentMethod } = data;

        let body: {
          payment_method:
            | {
                type: 'BankCard';
                stripe_source_id: string;
                name?: string;
                external?: boolean;
              }
            | {
                type: 'BankAccount';
                name: string;
                account_number?: string;
                routing_number?: string;
                plaid_token?: string;
                plaid_id?: string;
                external?: boolean;
              };
        };

        if (paymentMethod.type === 'BankCard') {
          body = {
            payment_method: {
              type: 'BankCard',
              stripe_source_id: paymentMethod.stripeSourceId,
              name: paymentMethod.name,
              external: paymentMethod.external,
            },
          };
        } else {
          body = {
            payment_method: {
              type: 'BankAccount',
              name: paymentMethod.name,
              account_number: paymentMethod.accountNumber,
              routing_number: paymentMethod.routingNumber,
              plaid_token: paymentMethod.plaidToken,
              plaid_id: paymentMethod.plaidId,
              external: paymentMethod.external,
            },
          };
        }

        return {
          url: '/dashboard/payment_methods',
          method: 'POST',
          body,
        };
      },
      transformResponse: (response: CreatePaymentMethodApiResponse) => ({
        success: response.success,
        message: response.message,
        paymentMethod: {
          id: response.payment_method.id,
          createdAt: response.payment_method.created_at,
          cardType: response.payment_method.card_type,
        },
      }),
      invalidatesTags: ['PaymentMethod'],
    }),

    // listPaymentMethods: builder.mutation<LinkTokenResponse, void>({
    //   query: () => "/payment_methods",
    //   invalidatesTags: ["PaymentMethod"],
    // }),

    // verifyPaymentMethod: builder.mutation<any, { id: string; amounts: number[] }>({
    //   query: ({ id, amounts }) => ({
    //     url: `/payment_methods/${id}/verify`,
    //     method: "PUT",
    //     body: { amounts },
    //   }),
    //   invalidatesTags: ["PaymentMethod"],
    // }),

    linkToken: builder.mutation<LinkTokenResponse, void>({
      query: () => ({
        url: '/dashboard/payment_methods/link_token',
        method: 'POST',
      }),
      transformResponse: (res: LinkTokenApiResponse) => ({
        linkToken: res.link_token,
        user: res.user,
        clientName: res.client_name,
        products: res.products,
        countryCodes: res.country_codes,
        language: res.language,
      }),
    }),
  }),
});

export const {
  useCreatePaymentMethodMutation,
  // useListPaymentMethodsMutation,
  // useVerifyPaymentMethodMutation,
  useLinkTokenMutation,
} = paymentMethodsApi;
