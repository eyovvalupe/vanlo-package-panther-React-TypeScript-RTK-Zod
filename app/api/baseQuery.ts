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
import toast from 'react-hot-toast';
import type { RootState } from 'store';

/**
 * Shared baseQuery for all RTK Query APIs.
 *
 * - Sets baseUrl from VITE_API_URL (env).
 * - Injects X-API-Token header from Redux or localStorage.
 * - Can be extended with more global headers or logic.
 */
const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BACKEND_HOST || '/',
  prepareHeaders: (headers, { getState }) => {
    const state = getState() as RootState;
    const token = state.auth?.token;
    if (token) {
      headers.set('X-API-Token', token);
    }
    return headers;
  },
});

/**
 * Enhanced base query with global error handling
 * Handles all API errors automatically with appropriate user feedback
 */
export const baseQuery: typeof rawBaseQuery = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  // Handle successful HTTP responses with success: false
  if (result.data && typeof result.data === 'object' && 'success' in result.data && result.data.success === false) {
    const data = result.data as {
      success: false;
      message?: string;
      errors?: string[] | string;
    };

    // if (data.message) {
    //   toast.error(data.message);
    // } else if (data.errors) {
    //   const errorMessage = Array.isArray(data.errors) ? data.errors.join(', ') : data.errors;
    //   toast.error(errorMessage);
    // } else {
    //   toast.error('Operation failed. Please try again.');
    // }

    // Return the result as-is, the toast has already shown the error
    // Components can check result.success === false to handle the error

    return {
      error: {
        status: 400,
        data,
      },
    };
  }

  if (result.error) {
    const { status, data } = result.error as {
      status?: number;
      data?: {
        message?: string;
        errors?: string[] | string;
        error?: string;
      };
    };

    // Handle different HTTP status codes
    switch (status) {
      case 401: {
        // Unauthorized → logout globally and redirect
        const { reset } = await import('features/auth/authSlice');
        api.dispatch(reset());
        toast.error('Session expired. Please log in again.');
        window.location.href = '/login';
        break;
      }

      case 403:
        toast.error('Access denied. You do not have permission to perform this action.');
        break;

      case 404:
        toast.error('Resource not found. Please try again.');
        break;

      case 422:
        // Validation errors - handle in component or show generic message
        if (data?.errors) {
          const errorMessage = Array.isArray(data.errors) ? data.errors.join(', ') : data.errors;
          toast.error(errorMessage);
        } else if (data?.message) {
          toast.error(data.message);
        } else {
          toast.error('Validation failed. Please check your input.');
        }
        break;

      case 429:
        toast.error('Too many requests. Please wait a moment and try again.');
        break;

      case 500:
        toast.error('Server error. Please try again later.');
        break;

      case 502:
      case 503:
      case 504:
        toast.error('Service temporarily unavailable. Please try again later.');
        break;

      default:
        // Handle network errors and other cases
        if (status === undefined) {
          toast.error('Network error. Please check your connection and try again.');
        } else if (status >= 500) {
          toast.error('Server error. Please try again later.');
        } else {
          // Handle API response errors with messages
          if (data?.message) {
            toast.error(data.message);
          } else if (data?.errors) {
            const errorMessage = Array.isArray(data.errors) ? data.errors.join(', ') : data.errors;
            toast.error(errorMessage);
          } else {
            toast.error('Something went wrong. Please try again.');
          }
        }
        break;
    }
  }

  return result;
};
