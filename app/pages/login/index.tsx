import { useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import GoogleButton from 'components/GoogleButton';
import type { UseFormReturn } from 'react-hook-form';
import type { GoogleError, Login } from 'types/auth';
import { Input, Button, Form, FormItem } from 'components';
import { useLoginMutation, useGoogleLoginMutation } from 'api/authApi';
import { loginSchema } from 'utils/validation';
import toast from 'react-hot-toast';
import type { LoginData } from 'types/auth';
import './Login.scss';

const LoginPage = () => {
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();
  const [googleLogin, { isLoading: isGoogleLoading }] = useGoogleLoginMutation();
  const formRef = useRef<UseFormReturn | null>(null);

  const onSubmit = async () => {
    try {
      const data = formRef.current?.getValues() as LoginData;
      const submitData: Login = {
        email: data?.email,
        password: data?.password,
      };
      await login(submitData).unwrap()
      navigate('/');
    } catch (err) {
      // Network errors and other exceptions are handled by baseQuery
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
      console.error('Google login error:', error);
      // Errors are automatically handled by baseQuery, but we can add specific handling here
      if (error instanceof Error && error.message.includes('fetch user info')) {
        toast.error('Failed to get user information from Google. Please try again.');
      }
    }
  };

  const handleGoogleError = (error?: GoogleError) => {
    console.error('Google login error:', error);

    // Check if it's a configuration issue
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientId || clientId.includes('your-google-client-id')) {
      toast.error('Google login is not configured. Please contact support.');
      return;
    }

    // Provide more specific error messages
    if (error?.error === 'popup_closed_by_user') {
      toast.error('Google login was cancelled.');
    } else if (error?.error === 'access_denied') {
      toast.error('Google login access was denied.');
    } else {
      toast.error('Google login failed. Please try again.');
    }
  };

  return (
    <div className="login-card">
      <h2 className="login-title">Welcome back</h2>

      <GoogleButton
        className="login-google"
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
        loading={isGoogleLoading}
      />

      <div className="login-divider">
        <span>or</span>
      </div>

      <Form ref={formRef} onSubmit={onSubmit} schema={loginSchema}>
        <FormItem label="Email" required name="email">
          <Input className="login-input" size="large" type="email" placeholder="Enter your email" />
        </FormItem>

        <FormItem label="Password" required name="password">
          <Input className="login-input" size="large" type="password" placeholder="Enter your Password" />
        </FormItem>

        <Link to="/forgot-password" className="login-forgot">
          Forgot password?
        </Link>
        <Button type="submit" loading={isLoading}>
          Log In
        </Button>
      </Form>
    </div>
  );
};

export default LoginPage;
