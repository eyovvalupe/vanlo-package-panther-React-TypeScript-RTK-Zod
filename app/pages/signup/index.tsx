import { z } from 'zod';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { Input, Button, FormItem, Checkbox } from 'components';
import Form from 'components/Form';
import GoogleButton from 'components/GoogleButton';
import { useSignupMutation, useGoogleLoginMutation } from 'api/authApi';
import { saveApiToken } from 'api/tokenSlice';
import { useAppDispatch } from 'store';
import { signupSchema } from 'utils/validation';
import './Signup.scss';

// Extended schema for signup form with terms acceptance
const signupFormSchema = signupSchema.extend({
  acceptTerms: z.boolean().refine((val: boolean) => val === true, {
    message: 'You must accept the Terms of Service and Privacy Policy',
  }),
});

type SignupFormWithTerms = z.infer<typeof signupFormSchema>;

const SignupPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [signup, { isLoading }] = useSignupMutation();
  const [googleLogin, { isLoading: isGoogleLoading }] = useGoogleLoginMutation();

  const onSubmit = async (data: SignupFormWithTerms) => {
    try {
      const result = await signup({
        email: data.email,
        password: data.password,
        name: data.fullName,
        accept_terms_and_conditions: data.acceptTerms,
      }).unwrap();

      // Handle success - only if API call succeeds
      if (result.success === true) {
        if (result.api_token) {
          dispatch(saveApiToken(result.api_token));
          toast.success('Account created successfully! Please complete your profile.');
          navigate(result.location || '/onboarding');
        }
      }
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
      const userInfo = await userInfoResponse.json();

      // Send access token and user info to backend
      const result = await googleLogin({
        credential: tokenResponse.access_token,
        userInfo: userInfo,
      }).unwrap();

      if (result.success === true) {
        if (result.data?.api_token) {
          dispatch(saveApiToken(result.data.api_token));
        } else {
          toast.error('Login successful but no token received. Please try again.');
        }
      }
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  const handleGoogleError = () => {
    console.error('Google signup error - check if Client ID is valid');
    toast.error('Google signup failed. Please try again.');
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

      <Form onSubmit={onSubmit} schema={signupFormSchema} className="signup-form">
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
