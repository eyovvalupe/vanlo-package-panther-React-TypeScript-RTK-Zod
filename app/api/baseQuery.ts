/**
 * RTK Query API configuration for warehouse endpoints.
 *
 * - Uses global baseUrl from environment variable (VITE_API_URL) for backend host.
 * - Automatically injects X-API-Token header into all requests.
 *   - Token is read from Redux state (apiToken slice) and falls back to localStorage for persistence.
 *   - Use setToken/clearToken actions (with saveApiToken/removeApiToken thunks) to update token on login/logout.
 *
 * Usage:
 *   - To update the token after login:
 *       dispatch(saveApiToken(tokenString));
 *   - To clear the token on logout:
 *       dispatch(removeApiToken());
 *
 * The API hook (e.g. useGetWarehouseAddressesQuery) will always have the correct header.
 */
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../store';

/**
 * Shared baseQuery for all RTK Query APIs.
 *
 * - Sets baseUrl from VITE_API_URL (env).
 * - Injects X-API-Token header from Redux or localStorage.
 * - Can be extended with more global headers or logic.
 */
export const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || '/',
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state.apiToken?.token;
    if (token) {
      headers.set('X-API-Token', token);
    }
    return headers;
  },
});
