import { createSlice } from '@reduxjs/toolkit';
import { authApi } from 'api/authApi';
import type { GetSettingsResponse } from 'api/authApi';

const TOKEN_KEY = 'PACKAGE-PANTHER-X-API-TOKEN';

interface InitialState {
  token: string | null;
  isOnboarding: boolean;
  messages: { [key: string]: string };
  user: {
    id: number;
    publicId: string;
    isPrimary: boolean;
    name: string;
    email: string;
    phone: string;
    billingEqContact: string;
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
    externallyBilled: boolean | null;
    salesChannel: string | null;
    billingType: string | null;
    person: object | null;
    tosToAccept: boolean;
    isOnboard: boolean;
    unconfirmed_email: string | null;
  };
  settings: GetSettingsResponse;
}

const initialState: InitialState = {
  token: typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null,
  isOnboarding: false,
  messages: {},
  user: {
    id: 0,
    publicId: '',
    isPrimary: false,
    name: '',
    email: '',
    phone: '',
    billingEqContact: '',
    settings: {},
    keys: {
      stripe: {
        pk: '',
      },
      plaid: {
        pk: '',
        env: '',
      },
    },
    externallyBilled: false,
    salesChannel: null,
    billingType: null,
    person: null,
    tosToAccept: false,
    isOnboard: false,
    unconfirmed_email: null,
  },
  settings: {},
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    reset: (state) => {
      state.token = null;
      state.isOnboarding = false;
      state.user = initialState.user;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(authApi.endpoints.getCurrentUser.matchFulfilled, (state, { payload }) => {
      state.isOnboarding = payload.is_onboard ?? false;
      state.user = {
        id: payload.id,
        publicId: payload.public_id,
        isPrimary: payload.is_primary,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        billingEqContact: payload.billing_eq_contact,
        settings: payload.settings,
        keys: {
          stripe: {
            pk: payload.keys.stripe.pk,
          },
          plaid: {
            pk: payload.keys.plaid.pk,
            env: payload.keys.plaid.env,
          },
        },
        externallyBilled: payload.externally_billed,
        salesChannel: payload.sales_channel,
        billingType: payload.billing_type,
        person: payload.person,
        tosToAccept: payload.tos_to_accept,
        isOnboard: payload.is_onboard,
        unconfirmed_email: payload.unconfirmed_email,
      };
    });

    builder.addMatcher(authApi.endpoints.signup.matchFulfilled, (state, { payload }) => {
      state.messages['register'] = payload.message;
    });

    builder.addMatcher(authApi.endpoints.login.matchFulfilled, (state, { payload }) => {
      state.token = payload.data.api_token ?? null;
      state.isOnboarding = payload.data.is_onboard ?? false;

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
      }
    });

    builder.addMatcher(authApi.endpoints.googleLogin.matchFulfilled, (state, { payload }) => {
      state.token = payload.data.api_token ?? null;
      state.isOnboarding = payload.data.is_onboard ?? false;

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
      }
    });

    builder.addMatcher(authApi.endpoints.onboarding.matchFulfilled, (state, { payload }) => {
      state.token = payload.data.api_token ?? null;
      state.isOnboarding = payload.data.is_onboard ?? false;

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
      }
    });

    builder.addMatcher(authApi.endpoints.changeUserInfo.matchFulfilled, (state, { payload }) => {
      state.user = state.user = {
        id: payload.user.id,
        publicId: payload.user.public_id,
        isPrimary: payload.user.is_primary,
        name: payload.user.name,
        email: payload.user.email,
        phone: payload.user.phone,
        billingEqContact: payload.user.billing_eq_contact,
        settings: payload.user.settings,
        keys: {
          stripe: {
            pk: payload.user.keys.stripe.pk,
          },
          plaid: {
            pk: payload.user.keys.plaid.pk,
            env: payload.user.keys.plaid.env,
          },
        },
        externallyBilled: payload.user.externally_billed,
        salesChannel: payload.user.sales_channel,
        billingType: payload.user.billing_type,
        person: payload.user.person,
        tosToAccept: payload.user.tos_to_accept,
        isOnboard: payload.user.is_onboard,
        unconfirmed_email: payload.user.unconfirmed_email,
      };
    });

    builder.addMatcher(authApi.endpoints.getSettings.matchFulfilled, (state, { payload }) => {
      state.settings = {
        ...state.settings,
        labelLayout: payload.label_layout,
        labelFormat: payload.label_format,
        packingGift: payload.packing_gift,
        spreadsheetExportFormat: payload.spreadsheet_export_format,
        automaticAddressCorrection: payload.automatic_address_correction,
      };
    });

    builder.addMatcher(authApi.endpoints.updateSettings.matchFulfilled, (state, { payload }) => {
      state.settings = {
        ...state.settings,
        labelLayout: payload.settings.label_layout,
        labelFormat: payload.settings.label_format,
        packingGift: payload.settings.packing_gift,
        spreadsheetExportFormat: payload.settings.spreadsheet_export_format,
        automaticAddressCorrection: payload.settings.automatic_address_correction,
      };
    });
  },
});

export const { reset } = authSlice.actions;

export default authSlice.reducer;
