export interface Login {
  email: string;
  password: string;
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

export interface VerifyEmail {
  confirmationToken: string;
}

export interface GoogleError {
  error: string;
}
