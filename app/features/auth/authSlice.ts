import { createSlice } from '@reduxjs/toolkit';
import { authApi } from 'api/authApi';
import type { GetCurrentUser, GetSettings } from 'types/auth';

const TOKEN_KEY = 'PACKAGE-PANTHER-X-API-TOKEN';

interface InitialState {
  token: string | null;
  isOnboarding: boolean;
  messages: { [key: string]: string };
  user: GetCurrentUser;
  settings: GetSettings;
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
    unconfirmedEmail: null,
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
      state.isOnboarding = payload.isOnboard ?? false;
      state.user = {
        id: payload.id,
        publicId: payload.publicId,
        isPrimary: payload.isPrimary,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        billingEqContact: payload.billingEqContact,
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
        externallyBilled: payload.externallyBilled,
        salesChannel: payload.salesChannel,
        billingType: payload.billingType,
        person: payload.person,
        tosToAccept: payload.tosToAccept,
        isOnboard: payload.isOnboard,
        unconfirmedEmail: payload.unconfirmedEmail,
      };
    });

    builder.addMatcher(authApi.endpoints.signup.matchFulfilled, (state, { payload }) => {
      state.messages['register'] = payload.message;
    });

    builder.addMatcher(authApi.endpoints.login.matchFulfilled, (state, { payload }) => {
      state.token = payload.data.apiToken ?? null;
      state.isOnboarding = payload.data.isOnboard ?? false;

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
      }
    });

    builder.addMatcher(authApi.endpoints.googleLogin.matchFulfilled, (state, { payload }) => {
      state.token = payload.data.apiToken ?? null;
      state.isOnboarding = payload.data.isOnboard ?? false;

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
      }
    });

    builder.addMatcher(authApi.endpoints.onboarding.matchFulfilled, (state, { payload }) => {
      state.token = payload.data.apiToken ?? null;
      state.isOnboarding = payload.data.isOnboard ?? false;

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
      }
    });

    builder.addMatcher(authApi.endpoints.changeUserInfo.matchFulfilled, (state, { payload }) => {
      state.user = state.user = {
        id: payload.user.id,
        publicId: payload.user.publicId,
        isPrimary: payload.user.isPrimary,
        name: payload.user.name,
        email: payload.user.email,
        phone: payload.user.phone,
        billingEqContact: payload.user.billingEqContact,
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
        externallyBilled: payload.user.externallyBilled,
        salesChannel: payload.user.salesChannel,
        billingType: payload.user.billingType,
        person: payload.user.person,
        tosToAccept: payload.user.tosToAccept,
        isOnboard: payload.user.isOnboard,
        unconfirmedEmail: payload.user.unconfirmedEmail,
      };
    });

    builder.addMatcher(authApi.endpoints.getSettings.matchFulfilled, (state, { payload }) => {
      state.settings = {
        ...state.settings,
        labelLayout: payload.labelLayout,
        labelFormat: payload.labelFormat,
        packingGift: payload.packingGift,
        spreadsheetExportFormat: payload.spreadsheetExportFormat,
        automaticAddressCorrection: payload.automaticAddressCorrection,
      };
    });

    builder.addMatcher(authApi.endpoints.updateSettings.matchFulfilled, (state, { payload }) => {
      state.settings = {
        ...state.settings,
        labelLayout: payload.settings.labelLayout,
        labelFormat: payload.settings.labelFormat,
        packingGift: payload.settings.packingGift,
        spreadsheetExportFormat: payload.settings.spreadsheetExportFormat,
        automaticAddressCorrection: payload.settings.automaticAddressCorrection,
      };
    });
  },
});

export const { reset } = authSlice.actions;

export default authSlice.reducer;
