import { useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import { Input, Button, Form, FormItem } from 'components';
import GoogleButton from 'components/GoogleButton';
import { Link } from 'react-router';
import { useLoginMutation, useGoogleLoginMutation, useVerifyEmailMutation } from 'api/authApi';
import { loginSchema, type LoginFormData } from 'utils/validation';
import './Login.scss';

const LoginPage = () => {
  const [login, { isLoading }] = useLoginMutation();
  const [verifyEmail] = useVerifyEmailMutation();
  const [googleLogin, { isLoading: isGoogleLoading }] = useGoogleLoginMutation();

  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');
  const toastShown = useRef(false);

  useEffect(() => {
    if (token && !toastShown.current) {
      toastShown.current = true;
      const verify = async () => {
        try {
          await verifyEmail({ confirmation_token: token })
            .unwrap()
            .then((data) => {
              if (data.success) {
                toast.success(data.message);
              } else if (!data.success) {
                toast.error(data.message);
              } else toast.error('Email verification failed with Network Error');
            });
        } catch (err) {
          console.error('Email verification failed:', err);
        }
      };

      verify();
    }
  }, [token, verifyEmail]);

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login({
        email: data.email,
        password: data.password,
      }).unwrap();
    } catch {
      // Network errors and other exceptions are handled by baseQuery
    }
  };

  const handleGoogleSuccess = async (tokenResponse: { access_token: string }) => {
    try {
      // Get user info from Google using the access token
      const userInfoResponse = await fetch(
        `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokenResponse.access_token}`
      );
      const userInfo = await userInfoResponse.json();

      // Send access token and user info to backend
      await googleLogin({
        credential: tokenResponse.access_token,
        userInfo: userInfo,
      }).unwrap();
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  const handleGoogleError = () => {
    console.error('Google login error - check if Client ID is valid');
    toast.error('Google login failed. Please try again.');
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

      <Form onSubmit={onSubmit} schema={loginSchema}>
        <FormItem label="Email" required name="email">
          <Input size="large" type="email" placeholder="Enter your email" />
        </FormItem>

        <FormItem label="Password" required name="password">
          <Input size="large" type="password" placeholder="Enter your Password" />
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
