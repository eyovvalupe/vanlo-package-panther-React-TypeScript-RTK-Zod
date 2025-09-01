import { createSlice } from '@reduxjs/toolkit';

import type { PayloadAction } from '@reduxjs/toolkit';
import type { AppDispatch } from '../store';

const TOKEN_KEY = 'PACKAGE-PANTHER-X-API-TOKEN';

interface TokenState {
  token: string | null;
}

const initialState: TokenState = {
  token: typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null,
};

export const tokenSlice = createSlice({
  name: 'apiToken',
  initialState,
  reducers: {
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem(TOKEN_KEY, action.payload);
      }
    },
    clearToken(state) {
      state.token = null;
      if (typeof window !== 'undefined') {
        localStorage.removeItem(TOKEN_KEY);
      }
    },
  },
});

export const { setToken, clearToken } = tokenSlice.actions;

// Helper thunks for usage in components
export const saveApiToken = (token: string) => (dispatch: AppDispatch) => {
  dispatch(setToken(token));
};

export const removeApiToken = () => (dispatch: AppDispatch) => {
  dispatch(clearToken());
};

export default tokenSlice.reducer;
