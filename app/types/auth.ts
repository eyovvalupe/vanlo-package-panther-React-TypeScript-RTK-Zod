export interface Login {
  email: string;
  password: string;
}

export interface LoginRes {
  success: boolean;
  token?: string;
  data: {
    apiToken?: string;
    isOnboard?: boolean;
    user?: object;
  };
  message?: string;
  errors?: string[];
}

export interface Signup {
  email: string;
  password: string;
  name: string;
  acceptTermsAndConditions: boolean;
}

export interface Onboarding {
  phoneNumber?: string;
  address?: string;
  address2?: string;
  city?: string;
  state?: string;
  zipcode?: string;
  useAsReturnAddress?: boolean;
}

export interface OnboardingRes {
  success: boolean;
  data: {
    apiToken?: string;
    isOnboard?: boolean;
    user?: object;
  };
  message?: string;
  errors?: {
    [key: string]: string[];
  };
}

export interface ForgotPassword {
  email: string;
}

export interface ResetPassword {
  passwordConfirmation: string;
  password: string;
  token?: string; // Reset token from email link
}

export interface GoogleLogin {
  credential: string; // Google access token
  userInfo?: {
    id: string;
    email: string;
    name: string;
    picture?: string;
  };
}

export interface GoogleLoginRes {
  success: boolean;
  message?: string;
  data: {
    apiToken: string;
    user?: {
      id: number;
      email: string;
      name?: string;
    };
    isOnboard: boolean;
  };
  errors?: string[];
}

export interface VerifyEmail {
  confirmationToken: string;
}

export interface GoogleError {
  error: string;
}

export interface GetCurrentUser {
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
  unconfirmedEmail: string | null;
}

export type SettingType = 'boolean' | 'string' | 'integer';

export interface SettingOption {
  type: SettingType;
  value: string | number | boolean | null;
  options?: Array<string | number | [string, number]>;
}

export interface GetSettings {
  [key: string]: SettingOption;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ResetPasswordData {
  password: string;
  confirmPassword: string;
  token?: string;
}

export interface SignupData {
  email: string;
  password: string;
  fullName: string;
  acceptTerms: boolean;
}

export interface SignupDetailData {
  address: string;
  apartment: string;
  city: string;
  state: string;
  zipcode: string;
  phoneNumber: string;
  useReturnAddress: boolean;
}
