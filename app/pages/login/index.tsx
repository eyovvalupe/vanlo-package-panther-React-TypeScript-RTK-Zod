import toast from 'react-hot-toast';
import { Input, Button, Form, FormItem } from 'components';
import GoogleButton from 'components/GoogleButton';
import { Link } from 'react-router';
import { useLoginMutation, useGoogleLoginMutation } from 'api/authApi';
import { saveApiToken } from 'api/tokenSlice';
import { loginSchema, type LoginFormData } from 'utils/validation';
import { useAppDispatch } from 'store';
import './Login.scss';

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [googleLogin, { isLoading: isGoogleLoading }] = useGoogleLoginMutation();

  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await login({
        email: data.email,
        password: data.password,
      }).unwrap();

      if (result.success === true) {
        if (result.token) {
          dispatch(saveApiToken(result.token));
          toast.success('Welcome back! You have been logged in successfully.');
        }
      }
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
      const result = await googleLogin({
        credential: tokenResponse.access_token,
        userInfo: userInfo,
      }).unwrap();

      if (result.success === true) {
        if (result.token) {
          dispatch(saveApiToken(result.token));
          toast.success('Welcome! You have been logged in successfully with Google.');
        } else {
          toast.error('Login successful but no token received. Please try again.');
        }
      } else {
        toast.error(result.message || 'Google login failed. Please try again.');
      }
    } catch (error: unknown) {
      console.error('Google login error:', error);

      // Handle different types of errors
      if (error && typeof error === 'object' && 'data' in error) {
        const apiError = error as { data?: { message?: string; errors?: string[] | string } };
        if (apiError.data?.message) {
          toast.error(apiError.data.message);
        } else if (apiError.data?.errors) {
          const errorMessage = Array.isArray(apiError.data.errors)
            ? apiError.data.errors.join(', ')
            : apiError.data.errors;
          toast.error(errorMessage);
        } else {
          toast.error('Google login failed. Please try again.');
        }
      } else {
        toast.error('Google login failed. Please try again.');
      }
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
