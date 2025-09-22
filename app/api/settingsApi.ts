import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

export interface UpdateSettingsRequest {
  label_size?: string;
  label_filetype?: string;
  packing_lists?: string;
  spreadsheet_export?: string;
  address_correction?: string;
}

export interface UpdateSettingsResponse {
  success: boolean;
  message: string;
  settings: object;
}

export interface ChangeUserInfoRequest {
  email: string,
  firstName: string,
  lastName: string,
}

export interface ChangeUserInfoResponse {
  success: boolean;
  message: string;
  user: object;
}

export interface CheckPasswordRequest {
    password: string,
}

export interface CheckPasswordResponse {
    success: boolean;
}

export const settingsApi = createApi({
  reducerPath: 'settingsApi',
  baseQuery,
  tagTypes: ['Setting'],
  endpoints: (builder) => ({
    updateSettings: builder.mutation<UpdateSettingsResponse, UpdateSettingsRequest>({
      query: (data) => ({
        url: '/dashboard/user/settings',
        method: 'PATCH',
        body: {
          settings: {
            label_layout: data.label_size,
            label_format: data.label_filetype,
            packing_lists: data.packing_lists,
            spreadsheet_export: data.spreadsheet_export,
            address_correction: data.address_correction,
          }
        },
      }),
      invalidatesTags: ['Setting'],
    }),

    changeUserInfo: builder.mutation<ChangeUserInfoResponse, ChangeUserInfoRequest>({
      query: (data) => ({
        url: '/dashboard/user',
        method: 'PATCH',
        body: {
          user: {
            name: data.firstName + ' ' + data.lastName,
            email: data.email,
          },
        },
      }),
      invalidatesTags: ['Setting'],
    }),

    checkPassword: builder.mutation<CheckPasswordResponse, CheckPasswordRequest>({
      query: (data) => ({
        url: '/dashboard/user/check_password',
        method: 'POST',
        body: {
          password: data.password,
        },
      }),
      invalidatesTags: ['Setting'],
    }),
  }),
});

export const {
  useUpdateSettingsMutation,
  useChangeUserInfoMutation,
  useCheckPasswordMutation,
} = settingsApi;
