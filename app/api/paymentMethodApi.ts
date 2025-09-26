// services/paymentMethodsApi.ts
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from './baseQuery';

export interface CreatePaymentMethodResponse {
  success: boolean;
  message: string;
  payment_method: object;
}

export interface CreatePaymentMethodRequest {
  payment_method: {
    type: "BankCard" | "BankAccount";
    stripe_source_id?: string;  // for card
    account_number?: string;    // for bank
    routing_number?: string;    // for bank
    external?: boolean;
  };
}

export const paymentMethodsApi = createApi({
  reducerPath: "paymentMethodsApi",
  baseQuery,
  tagTypes: ["PaymentMethod"],

  endpoints: (builder) => ({
    createPaymentMethod: builder.mutation<CreatePaymentMethodResponse, CreatePaymentMethodRequest>({
      query: (data) => ({
        url: "/dashboard/payment_methods",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["PaymentMethod"],
    }),

    // listPaymentMethods: builder.query<any, void>({
    //   query: () => "/payment_methods",
    //   providesTags: ["PaymentMethod"],
    // }),


    // verifyPaymentMethod: builder.mutation<any, { id: string; amounts: number[] }>({
    //   query: ({ id, amounts }) => ({
    //     url: `/payment_methods/${id}/verify`,
    //     method: "PUT",
    //     body: { amounts },
    //   }),
    //   invalidatesTags: ["PaymentMethod"],
    // }),

    // linkToken: builder.mutation<any, void>({
    //   query: () => ({
    //     url: "/payment_methods/link_token",
    //     method: "POST",
    //   }),
    // }),
  }),
});

export const {
  useCreatePaymentMethodMutation,
  // useListPaymentMethodsQuery,
  // useVerifyPaymentMethodMutation,
  // useLinkTokenMutation,
} = paymentMethodsApi;
