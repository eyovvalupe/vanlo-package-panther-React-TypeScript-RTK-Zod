import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { authApi } from 'api/authApi';

const TOKEN_KEY = 'PACKAGE-PANTHER-X-API-TOKEN';
const ISONBOARDED = 'ISONBOARDED';

interface InitialState {
    token: string | null;
    isOnboarded: boolean;
}

const initialState: InitialState = {
    token: typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null,
    isOnboarded:
        typeof window !== 'undefined' && localStorage.getItem(ISONBOARDED) !== null
            ? JSON.parse(localStorage.getItem(ISONBOARDED)!)
            : false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        reset: (state) => {
            state.token = null;
            state.isOnboarded = false;
        },
        setToken: (state, action: PayloadAction<string>) => {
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
        setOnboarded(state, action: PayloadAction<boolean>) {
            state.isOnboarded = action.payload;
            if (typeof window !== 'undefined') {
                localStorage.setItem(ISONBOARDED, JSON.stringify(action.payload));
            }
        },
        clearOnboarded(state) {
            state.isOnboarded = false;
            if (typeof window !== 'undefined') {
                localStorage.removeItem(ISONBOARDED);
            }
        },
    },
    extraReducers: (builder) => {
        builder.addMatcher(
            authApi.endpoints.signup.matchFulfilled,
            (state, { payload }) => {
                // Directly update the state instead of dispatching
                state.token = payload.data.api_token ?? null;        // fallback to null if undefined
                state.isOnboarded = payload.data.isOnboarded ?? false; // fallback to false if undefined

                if (typeof window !== 'undefined' && state.token !== null) {
                    localStorage.setItem(TOKEN_KEY, state.token);
                    localStorage.setItem(ISONBOARDED, JSON.stringify(state.isOnboarded));
                }
            }
        );

        builder.addMatcher(
            authApi.endpoints.googleLogin.matchFulfilled,
            (state, { payload }) => {
                // Directly update the state instead of dispatching
                state.token = payload.data.api_token ?? null;        // fallback to null if undefined
                state.isOnboarded = payload.data.isOnboarded ?? false; // fallback to false if undefined

                if (typeof window !== 'undefined' && state.token !== null) {
                    localStorage.setItem(TOKEN_KEY, state.token);
                    localStorage.setItem(ISONBOARDED, JSON.stringify(state.isOnboarded));
                }
            }
        );
    }
})

export const {
    reset,
    setToken,
    clearToken,
    setOnboarded,
    clearOnboarded
} = authSlice.actions

export default authSlice.reducer

