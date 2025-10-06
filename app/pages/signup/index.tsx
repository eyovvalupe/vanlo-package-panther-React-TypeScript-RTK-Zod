import { useRef } from 'react';
import { z } from 'zod';
import { signupSchema } from 'utils/validation';
import { useSignupMutation, useGoogleLoginMutation } from 'api/authApi';
import type { GoogleError, Signup, SignupData } from 'types/auth';
import { Input, Button, FormItem, Checkbox, Form } from 'components';
import type { UseFormReturn } from 'react-hook-form';
import GoogleButton from 'components/GoogleButton';
import toast from 'react-hot-toast';
import './Signup.scss';

// Extended schema for signup form with terms acceptance
const signupFormSchema = signupSchema.extend({
  acceptTerms: z.boolean().refine((val: boolean) => val === true, {
    message: 'You must accept the Terms of Service and Privacy Policy',
  }),
});

const SignupPage = () => {
  const [signup, { isLoading }] = useSignupMutation();
  const [googleLogin, { isLoading: isGoogleLoading }] = useGoogleLoginMutation();
  const formRef = useRef<UseFormReturn | null>(null);

  const onSubmit = async () => {
    try {
      const data = formRef.current?.getValues() as SignupData;
      const submitData: Signup = {
        email: data?.email,
        password: data?.password,
        name: data?.fullName,
        acceptTermsAndConditions: data?.acceptTerms,
      };
      const result = await signup(submitData).unwrap();
      toast.success(result.message);
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  const handleGoogleSuccess = async (tokenResponse: { access_token: string }) => {
    try {
      // Get user info from Google using the access token
      const userInfoResponse = await fetch(
        `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokenResponse.access_token}`
      );

      if (!userInfoResponse.ok) {
        throw new Error('Failed to fetch user info from Google');
      }

      const userInfo = await userInfoResponse.json();

      // Send access token and user info to backend
      await googleLogin({
        credential: tokenResponse.access_token,
        userInfo: userInfo,
      }).unwrap();
    } catch (error) {
      console.error('Google signup error:', error);
      // Errors are automatically handled by baseQuery, but we can add specific handling here
      if (error instanceof Error && error.message.includes('fetch user info')) {
        toast.error('Failed to get user information from Google. Please try again.');
      }
    }
  };

  const handleGoogleError = (error?: GoogleError) => {
    console.error('Google signup error:', error);

    // Check if it's a configuration issue
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId || clientId.includes('your-google-client-id')) {
      toast.error('Google signup is not configured. Please contact support.');
      return;
    }

    // Provide more specific error messages
    if (error?.error === 'popup_closed_by_user') {
      toast.error('Google signup was cancelled.');
    } else if (error?.error === 'access_denied') {
      toast.error('Google signup access was denied.');
    } else {
      toast.error('Google signup failed. Please try again.');
    }
  };

  return (
    <div className="signup-card">
      <h2 className="signup-title">Sign Up</h2>

      <GoogleButton
        className="signup-google"
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
        loading={isGoogleLoading}
      />

      <div className="signup-divider">
        <span>or</span>
      </div>

      <Form ref={formRef} onSubmit={onSubmit} schema={signupFormSchema} className="signup-form">
        <FormItem label="Full name" required name="fullName">
          <Input size="large" type="text" placeholder="Enter your full name" />
        </FormItem>

        <FormItem label="Email" required name="email">
          <Input size="large" type="email" placeholder="Enter your email" />
        </FormItem>

        <FormItem label="Password" required name="password">
          <Input size="large" type="password" placeholder="Enter your password" />
        </FormItem>

        <FormItem name="acceptTerms">
          <Checkbox label="Accept our Terms of Service and Privacy Policy" className="checkbox" />
        </FormItem>

        <Button type="submit" loading={isLoading}>
          Sign Up
        </Button>
      </Form>
    </div>
  );
};

export default SignupPage;
