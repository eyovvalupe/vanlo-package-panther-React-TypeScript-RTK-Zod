import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';

// Types for authentication requests and responses
export interface LoginRequest {
  email: string;
  password: string;
}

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

export interface SignupRequest {
  email: string;
  password: string;
  name: string;
  accept_terms_and_conditions: boolean;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  errors?: {
    [key: string]: string[];
  };
}

export interface OnboardingRequest {
  phone?: string;
  address?: string;
  address_2?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  use_as_return_address?: boolean;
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

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface ResetPasswordRequest {
  password_confirmation: string;
  password: string;
  token?: string; // Reset token from email link
}

export interface ResetPasswordResponse {
  success: boolean;
  message?: string;
  errors?: string[];
}

export interface GoogleLoginRequest {
  credential: string; // Google access token
  userInfo?: {
    id: string;
    email: string;
    name: string;
    picture?: string;
  };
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

export interface VerifyEmailRequest {
  confirmation_token: string;
}

export interface VerifyEmailResponse {
  success: boolean;
  message: string;
}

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
  settings: GetSettingsResponse;
}

export interface ChangeUserInfoRequest {
  email: string;
  first_name: string;
  last_name: string;
  password: string;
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
    login: builder.mutation<LoginResponse, LoginRequest>({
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
    signup: builder.mutation<SignupResponse, SignupRequest>({
      query: (userData) => ({
        url: '/users/sign_up',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['User'],
    }),

    // Onboarding endpoint
    onboarding: builder.mutation<OnboardingResponse, OnboardingRequest>({
      query: (data) => ({
        url: '/users/onboarding',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),

    // Forgot password endpoint
    forgotPassword: builder.mutation<ForgotPasswordResponse, ForgotPasswordRequest>({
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
    resetPassword: builder.mutation<ResetPasswordResponse, ResetPasswordRequest>({
      query: (data) => ({
        url: '/users/password',
        method: 'PUT',
        body: {
          user: {
            password_confirmation: data.password_confirmation,
            password: data.password,
            reset_password_token: data.token,
          },
        },
      }),
    }),

    // Google login endpoint
    googleLogin: builder.mutation<GoogleLoginResponse, GoogleLoginRequest>({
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
    verifyEmail: builder.mutation<VerifyEmailResponse, VerifyEmailRequest>({
      query: (data) => ({
        url: '/users/confirmation',
        method: 'POST',
        body: {
          confirmation_token: data.confirmation_token,
        },
      }),
      invalidatesTags: ['User'],
    }),

    updateSettings: builder.mutation<UpdateSettingsResponse, UpdateSettingsRequest>({
      query: (data) => ({
        url: '/dashboard/user/settings',
        method: 'PATCH',
        body: {
          settings: {
            label_layout: data.label_size,
            label_format: data.label_filetype,
            packing_gift: data.packing_lists,
            spreadsheet_export_format: data.spreadsheet_export,
            automatic_address_correction: data.address_correction,
          },
        },
      }),
      invalidatesTags: ['User'],
    }),

    changeUserInfo: builder.mutation<ChangeUserInfoResponse, ChangeUserInfoRequest>({
      query: (data) => ({
        url: '/dashboard/user',
        method: 'PATCH',
        body: {
          user: {
            name: data.first_name + ' ' + data.last_name,
            email: data.email,
            password: data.password,
          },
        },
      }),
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
