import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import type { Login, Signup, Onboarding, ForgotPassword, ResetPassword, GoogleLogin, VerifyEmail } from 'types/auth';
import type { UpdateSettings, ChangeUserInfo } from 'types/settings';
// Types for authentication responses

export interface LoginResponse {
  success: boolean;
  token?: string;
  data: {
    api_token?: string;
    is_onboard?: boolean;
    user?: object;
  };
  message?: string;
  errors?: string[];
}

export interface SignupResponse {
  success: boolean;
  message: string;
  errors?: {
    [key: string]: string[];
  };
}

export interface OnboardingResponse {
  success: boolean;
  location?: string;
  data: {
    api_token?: string;
    is_onboard?: boolean;
    user?: object;
  };
  message?: string;
  errors?: {
    [key: string]: string[];
  };
}

export interface ForgotPasswordResponse {
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface ResetPasswordResponse {
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface GoogleLoginResponse {
  success: boolean;
  location?: string;
  message?: string;
  data: {
    api_token: string;
    user?: {
      id: number;
      email: string;
      name?: string;
    };
    is_onboard: boolean;
  };
  errors?: string[];
}

export interface VerifyEmailResponse {
  success: boolean;
  message: string;
}

export interface UpdateSettingsResponse {
  success: boolean;
  message: string;
  settings: GetSettingsResponse;
}

export interface ChangeUserInfoResponse {
  success: boolean;
  message: string;
  user: GetCurrentUserResponse;
}

export interface GetCurrentUserResponse {
  id: number;
  public_id: string;
  is_primary: boolean;
  name: string;
  email: string;
  phone: string;
  billing_eq_contact: string;
  settings: object;
  keys: {
    stripe: {
      pk: string;
    };
    plaid: {
      pk: string;
      env: string;
    };
  };
  externally_billed: boolean | null;
  sales_channel: string | null;
  billing_type: string | null;
  person: object | null;
  tos_to_accept: boolean;
  is_onboard: boolean;
  unconfirmed_email: string | null;
}

export type SettingType = 'boolean' | 'string' | 'integer';

export interface SettingOption {
  type: SettingType;
  value: string | number | boolean | null;
  options?: Array<string | number | [string, number]>;
}

export interface GetSettingsResponse {
  [key: string]: SettingOption;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery,
  tagTypes: ['User'],
  endpoints: (builder) => ({
    // Login endpoint
    login: builder.mutation<LoginResponse, Login>({
      query: (credentials) => ({
        url: '/users/sign_in',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: {
          user: {
            email: credentials.email,
            password: credentials.password,
          },
        },
      }),
      invalidatesTags: ['User'],
    }),

    // Signup endpoint
    signup: builder.mutation<SignupResponse, Signup>({
      query: (userData) => ({
        url: '/users/sign_up',
        method: 'POST',
        body: {
          email: userData.email,
          password: userData.password,
          name: userData.name,
          accept_terms_and_conditions: userData.acceptTermsAndConditions,
        },
      }),
      invalidatesTags: ['User'],
    }),

    // Onboarding endpoint
    onboarding: builder.mutation<OnboardingResponse, Onboarding>({
      query: (data) => ({
        url: '/users/onboarding',
        method: 'POST',
        body: {
          phone_number: data.phoneNumber,
          address: data.address,
          address_2: data.address2,
          city: data.city,
          state: data.state,
          zipcode: data.zipcode,
          use_as_return_address: data.useAsReturnAddress,
        },
      }),
      invalidatesTags: ['User'],
    }),

    // Forgot password endpoint
    forgotPassword: builder.mutation<ForgotPasswordResponse, ForgotPassword>({
      query: (data) => ({
        url: '/users/password',
        method: 'POST',
        body: {
          user: {
            email: data.email,
          },
        },
      }),
    }),

    // Reset password endpoint
    resetPassword: builder.mutation<ResetPasswordResponse, ResetPassword>({
      query: (data) => ({
        url: '/users/password',
        method: 'PUT',
        body: {
          user: {
            password_confirmation: data.passwordConfirmation,
            password: data.password,
            reset_password_token: data.token,
          },
        },
      }),
    }),

    // Google login endpoint
    googleLogin: builder.mutation<GoogleLoginResponse, GoogleLogin>({
      query: (data) => ({
        url: '/users/google_sign_in',
        method: 'POST',
        body: {
          credential: data.credential,
          user_info: data.userInfo,
        },
      }),
      invalidatesTags: ['User'],
    }),

    //Verify Email registerd
    verifyEmail: builder.mutation<VerifyEmailResponse, VerifyEmail>({
      query: (data) => ({
        url: '/users/confirmation',
        method: 'POST',
        body: {
          confirmation_token: data.confirmationToken,
        },
      }),
      invalidatesTags: ['User'],
    }),

    updateSettings: builder.mutation<UpdateSettingsResponse, UpdateSettings>({
      query: (data) => ({
        url: '/dashboard/user/settings',
        method: 'PATCH',
        body: {
          settings: {
            label_layout: data.labelSize,
            label_format: data.labelFiletype,
            packing_gift: data.packingLists,
            spreadsheet_export_format: data.spreadsheetExport,
            automatic_address_correction: data.addressCorrection,
          },
        },
      }),
      invalidatesTags: ['User'],
    }),

    changeUserInfo: builder.mutation<ChangeUserInfoResponse, ChangeUserInfo>({
      query: (data) => {
        let body: Record<string, unknown> = {};

        if ('email' in data && 'password' in data) {
          // Case 1: update email/password
          body = {
            email: data.email,
            password: data.password,
          };
        } else if ('firstName' in data && 'lastName' in data) {
          // Case 2: update name
          body = {
            name: `${data.firstName} ${data.lastName}`,
          };
        } else {
          body = {
            email: data.email,
          };
        }

        return {
          url: '/dashboard/user',
          method: 'PATCH',
          body: { user: body },
        };
      },
      invalidatesTags: ['User'],
    }),

    // Logout endpoint (if needed)
    logout: builder.mutation<{ success: boolean }, void>({
      query: () => ({
        url: '/users/sign_out',
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),

    // Get current user (if needed)
    getCurrentUser: builder.mutation<GetCurrentUserResponse, void>({
      query: () => '/dashboard/user',
      invalidatesTags: ['User'],
    }),

    //Get user settings
    getSettings: builder.mutation<GetSettingsResponse, void>({
      query: () => '/dashboard/user/settings',
      invalidatesTags: ['User'],
    }),
  }),
});

export const {
  useLoginMutation,
  useSignupMutation,
  useOnboardingMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGoogleLoginMutation,
  useVerifyEmailMutation,
  useLogoutMutation,
  useUpdateSettingsMutation,
  useChangeUserInfoMutation,
  useGetCurrentUserMutation,
  useGetSettingsMutation,
} = authApi;
