import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { Input, Button, Form, FormItem } from "components";
import GoogleButton from "components/GoogleButton";
import { Link } from "react-router";
import { useLoginMutation } from "api/authApi";
import { saveApiToken } from "api/tokenSlice";
import { loginSchema, type LoginFormData } from "utils/validation";
import type { AppDispatch } from "store";
import "./Login.scss";

const LoginPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [login, { isLoading }] = useLoginMutation();

  const onSubmit = async (data: LoginFormData) => {
    console.log(data)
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

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
    // TODO: wire up Google authentication
  };

  return (
    <div className="login-card">
      <h2 className="login-title">Welcome back</h2>

      <GoogleButton className="login-google" onClick={handleGoogleLogin} />

      <div className="login-divider"><span>or</span></div>

      <Form
        onSubmit={onSubmit as any}
        schema={loginSchema}
      >
        <FormItem
          label="Email"
          required
          name="email"
        >
          <Input
            size="large"
            type="email"
            placeholder="Enter your email"
          />
        </FormItem>

        <FormItem
          label="Password"
          required
          name="password"
        >
          <Input
            size="large"
            type="password"
            placeholder="Enter your Password"
          />
        </FormItem>

        <Link to="/forgot-password" className="login-forgot">Forgot password?</Link>
        <Button type="submit" loading={isLoading}>
          Log In
        </Button>
      </Form>
    </div>
  );
};

export default LoginPage;
