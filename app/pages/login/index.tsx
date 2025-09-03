import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "components/Input";
import Button from "components/Button";
import GoogleButton from "components/GoogleButton";
import { Link } from "react-router";
import { loginSchema, type LoginFormData } from "../../utils/validation";
import "./Login.scss";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      console.log('Login data:', data);
      // TODO: wire up authentication flow
      // Example: await login(data.email, data.password);
    } catch (error) {
      console.error('Login failed:', error);
      // TODO: Handle login error (show toast, etc.)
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

      <form onSubmit={handleSubmit(onSubmit)} className="login-form">
        <Input
          size="large"
          label="Email"
          type="email"
          required
          placeholder="Enter your email"
          {...register('email')}
          error={errors.email?.message}
        />
        <Input
          size="large"
          label="Password"
          type="password"
          required
          placeholder="Enter your Password"
          {...register('password')}
          error={errors.password?.message}
        />
        <Link to="/forgot-password" className="login-forgot">Forgot password?</Link>
        <Button type="submit" loading={true}>
          {isSubmitting ? 'Logging in...' : 'Log In'}
        </Button>
      </form>
    </div>
  );
};

export default LoginPage;
