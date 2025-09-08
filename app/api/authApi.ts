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
  user?: {
    id: number;
    email: string;
    name?: string;
  };
  message?: string;
  errors?: string[];
}

export interface SignupRequest {
  email: string;
  password: string;
  full_name: string;
}

export interface SignupResponse {
  success: boolean;
  token?: string;
  user?: {
    id: number;
    email: string;
    name?: string;
  };
  message?: string;
  errors?: string[];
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
  data?: {
    api_token: string;
  };
  user?: {
    id: number;
    email: string;
    name?: string;
  };
  errors?: string[];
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
        url: '/users',
        method: 'POST',
        body: {
          user: {
            email: userData.email,
            password: userData.password,
            full_name: userData.full_name,
          },
        },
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

    // Logout endpoint (if needed)
    logout: builder.mutation<{ success: boolean }, void>({
      query: () => ({
        url: '/users/sign_out',
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),

    // Get current user (if needed)
    getCurrentUser: builder.query<{ user: LoginResponse['user'] }, void>({
      query: () => '/users/me',
      providesTags: ['User'],
    }),
  }),
});

export const {
  useLoginMutation,
  useSignupMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGoogleLoginMutation,
  useLogoutMutation,
  useGetCurrentUserQuery,
} = authApi;
