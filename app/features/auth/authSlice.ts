import { createSlice } from '@reduxjs/toolkit';
import { authApi } from 'api/authApi';

const TOKEN_KEY = 'PACKAGE-PANTHER-X-API-TOKEN';
const ISONBOARDED = 'ISONBOARDED';
const USER_INFO = 'USER_INFO';

interface InitialState {
  token: string | null;
  isOnboarded: boolean;
  messages: { [key: string]: string };
  user: object;
}

const initialState: InitialState = {
  token: typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null,
  isOnboarded:
    typeof window !== 'undefined' && localStorage.getItem(ISONBOARDED) !== null
      ? JSON.parse(localStorage.getItem(ISONBOARDED)!)
      : false,
  messages: {},
  user:
    typeof window !== 'undefined' && localStorage.getItem(USER_INFO)
      ? JSON.parse(localStorage.getItem(USER_INFO)!)
      : {},
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    reset: (state) => {
      state.token = null;
      state.isOnboarded = false;
      state.user = {};
      if (typeof window !== 'undefined') {
        localStorage.removeItem(TOKEN_KEY);
      }
      if (typeof window !== 'undefined') {
        localStorage.removeItem(ISONBOARDED);
      }
      if (typeof window !== 'undefined') {
        localStorage.removeItem(USER_INFO);
      }
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(authApi.endpoints.signup.matchFulfilled, (state, { payload }) => {
      state.messages['register'] = payload.message;
    });

    builder.addMatcher(authApi.endpoints.login.matchFulfilled, (state, { payload }) => {
      // Directly update the state instead of dispatching
      state.token = payload.data.api_token ?? null; // fallback to null if undefined
      state.isOnboarded = payload.data.is_onboard ?? false; // fallback to false if undefined
      state.user = payload.data.user ?? {};

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
        localStorage.setItem(ISONBOARDED, JSON.stringify(state.isOnboarded));
        localStorage.setItem(USER_INFO, JSON.stringify(state.user));
      }
    });

    builder.addMatcher(authApi.endpoints.googleLogin.matchFulfilled, (state, { payload }) => {
      // Directly update the state instead of dispatching
      state.token = payload.data.api_token ?? null; // fallback to null if undefined
      state.isOnboarded = payload.data.is_onboard ?? false; // fallback to false if undefined

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
        localStorage.setItem(ISONBOARDED, JSON.stringify(state.isOnboarded));
      }
    });

    builder.addMatcher(authApi.endpoints.onboarding.matchFulfilled, (state, { payload }) => {
      // Directly update the state instead of dispatching
      state.token = payload.data.api_token ?? null; // fallback to null if undefined
      state.isOnboarded = payload.data.is_onboard ?? false; // fallback to false if undefined

      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(TOKEN_KEY, state.token);
        localStorage.setItem(ISONBOARDED, JSON.stringify(state.isOnboarded));
      }
    });

    builder.addMatcher(authApi.endpoints.changeUserInfo.matchFulfilled, (state, { payload }) => {
      state.user = payload.user;
      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(USER_INFO, JSON.stringify(state.user));
      }
    });

    builder.addMatcher(authApi.endpoints.updateSettings.matchFulfilled, (state, { payload }) => {
      state.user = payload.user;
      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(USER_INFO, JSON.stringify(state.user));
      }
    });

    builder.addMatcher(authApi.endpoints.updateShopList.matchFulfilled, (state, { payload }) => {
      state.user = payload.user;
      if (typeof window !== 'undefined' && state.token !== null) {
        localStorage.setItem(USER_INFO, JSON.stringify(state.user));
      }
    });
  },
});

export const { reset } = authSlice.actions;

export default authSlice.reducer;
