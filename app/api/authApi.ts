import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from './baseQuery';
import type {
  Login,
  LoginRes,
  Signup,
  Onboarding,
  OnboardingRes,
  ForgotPassword,
  ResetPassword,
  GoogleLogin,
  GoogleLoginRes,
  VerifyEmail,
  GetCurrentUser,
} from 'types/auth';
import type {
  UpdateSettings,
  ChangeUserInfo,
  ChangeUserInfoRes,
  GetSettingsRes,
  UpdateSettingsRes,
} from 'types/settings';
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
  keys?: {
    stripe?: {
      pk: string;
    };
    plaid?: {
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
  notify_customer: SettingOption;
  notify_sales: SettingOption;
  label_layout: SettingOption;
  label_format: SettingOption;
  download_packing_slip: SettingOption;
  printer_id: SettingOption;
  print_labels_with_slips: SettingOption;
  recharge_threshold: SettingOption;
  replenishment_amount: SettingOption;
  primary_topup_method_id: SettingOption;
  secondary_topup_method_id: SettingOption;
  auto_approve_payouts: SettingOption;
  invoice_autopay_method_id: SettingOption;
  external_pull_account_id: SettingOption;
  packing_gift: SettingOption;
  spreadsheet_export_format: SettingOption;
  automatic_address_correction: SettingOption;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery,
  tagTypes: ['User'],
  endpoints: (builder) => ({
    // Login endpoint
    login: builder.mutation<LoginRes, Login>({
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
      transformResponse: (res: LoginResponse) => ({
        success: res.success,
        token: res.token,
        data: {
          apiToken: res.data.api_token,
          isOnboard: res.data.is_onboard,
          user: res.data.user,
        },
        message: res.message,
        errors: res.errors,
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
    onboarding: builder.mutation<OnboardingRes, Onboarding>({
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
      transformResponse: (res: OnboardingResponse) => ({
        success: res.success,
        data: {
          apiToken: res.data.api_token,
          isOnboard: res.data.is_onboard,
          user: res.data.user,
        },
        message: res.message,
        errors: res.errors,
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
    googleLogin: builder.mutation<GoogleLoginRes, GoogleLogin>({
      query: (data) => ({
        url: '/users/google_sign_in',
        method: 'POST',
        body: {
          credential: data.credential,
          user_info: data.userInfo,
        },
      }),
      transformResponse: (res: GoogleLoginResponse) => ({
        success: res.success,
        message: res.message ?? undefined,
        data: {
          apiToken: res.data.api_token,
          user: res.data.user
            ? {
                id: res.data.user.id,
                email: res.data.user.email,
                name: res.data.user.name,
              }
            : undefined,
          isOnboard: res.data.is_onboard,
        },
        errors: res.errors,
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

    updateSettings: builder.mutation<UpdateSettingsRes, UpdateSettings>({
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
      transformResponse: (res: UpdateSettingsResponse) => ({
        success: res.success,
        message: res.message,
        settings: {
          notifyCustomer: res.settings.notify_customer,
          notifySales: res.settings.notify_sales,
          labelLayout: res.settings.label_layout,
          labelFormat: res.settings.label_format,
          downloadPackingSlip: res.settings.download_packing_slip,
          printerId: res.settings.printer_id,
          printLabelsWithSlips: res.settings.print_labels_with_slips,
          rechargeThreshold: res.settings.recharge_threshold,
          replenishmentAmount: res.settings.replenishment_amount,
          primaryTopupMethodId: res.settings.primary_topup_method_id,
          secondaryTopupMethodId: res.settings.secondary_topup_method_id,
          autoApprovePayouts: res.settings.auto_approve_payouts,
          invoiceAutopayMethodId: res.settings.invoice_autopay_method_id,
          externalPullAccountId: res.settings.external_pull_account_id,
          packingGift: res.settings.packing_gift,
          spreadsheetExportFormat: res.settings.spreadsheet_export_format,
          automaticAddressCorrection: res.settings.automatic_address_correction,
        },
      }),
      invalidatesTags: ['User'],
    }),

    changeUserInfo: builder.mutation<ChangeUserInfoRes, ChangeUserInfo>({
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
      transformResponse: (res: ChangeUserInfoResponse) => ({
        success: res.success,
        message: res.message,
        user: {
          id: res.user.id,
          publicId: res.user.public_id,
          isPrimary: res.user.is_primary,
          name: res.user.name,
          email: res.user.email,
          phone: res.user.phone,
          billingEqContact: res.user.billing_eq_contact,
          settings: res.user.settings,
          keys: {
            stripe: {
              pk: res.user.keys?.stripe?.pk || '',
            },
            plaid: {
              pk: res.user.keys?.plaid?.pk || '',
              env: res.user.keys?.plaid?.env || '',
            },
          },
          externallyBilled: res.user.externally_billed,
          salesChannel: res.user.sales_channel,
          billingType: res.user.billing_type,
          person: res.user.person,
          tosToAccept: res.user.tos_to_accept,
          isOnboard: res.user.is_onboard,
          unconfirmedEmail: res.user.unconfirmed_email,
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
    getCurrentUser: builder.query<GetCurrentUser, void>({
      query: () => '/dashboard/user',
      transformResponse: (res: GetCurrentUserResponse) => ({
        id: res.id,
        publicId: res.public_id,
        isPrimary: res.is_primary,
        name: res.name,
        email: res.email,
        phone: res.phone,
        billingEqContact: res.billing_eq_contact,
        settings: res.settings,
        keys: {
          stripe: {
            pk: res.keys?.stripe?.pk || '',
          },
          plaid: {
            pk: res.keys?.plaid?.pk || '',
            env: res.keys?.plaid?.env || '',
          },
        },
        externallyBilled: res.externally_billed,
        salesChannel: res.sales_channel,
        billingType: res.billing_type,
        person: res.person,
        tosToAccept: res.tos_to_accept,
        isOnboard: res.is_onboard,
        unconfirmedEmail: res.unconfirmed_email,
      }),
    }),

    //Get user settings
    getSettings: builder.query<GetSettingsRes, void>({
      query: () => '/dashboard/user/settings',
      transformResponse: (res: GetSettingsResponse) => ({
        notifyCustomer: res.notify_customer,
        notifySales: res.notify_sales,
        labelLayout: res.label_layout,
        labelFormat: res.label_format,
        downloadPackingSlip: res.download_packing_slip,
        printerId: res.printer_id,
        printLabelsWithSlips: res.print_labels_with_slips,
        rechargeThreshold: res.recharge_threshold,
        replenishmentAmount: res.replenishment_amount,
        primaryTopupMethodId: res.primary_topup_method_id,
        secondaryTopupMethodId: res.secondary_topup_method_id,
        autoApprovePayouts: res.auto_approve_payouts,
        invoiceAutopayMethodId: res.invoice_autopay_method_id,
        externalPullAccountId: res.external_pull_account_id,
        packingGift: res.packing_gift,
        spreadsheetExportFormat: res.spreadsheet_export_format,
        automaticAddressCorrection: res.automatic_address_correction,
      }),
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
  useGetCurrentUserQuery,
  useGetSettingsQuery,
} = authApi;
