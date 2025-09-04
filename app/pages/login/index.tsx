import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import Input from "components/Input";
import Button from "components/Button";
import GoogleButton from "components/GoogleButton";
import { Link } from "react-router";
import { useLoginMutation } from "../../api/authApi";
import { saveApiToken } from "../../api/tokenSlice";
import { loginSchema, type LoginFormData } from "../../utils/validation";
import type { AppDispatch } from "../../store";
import "./Login.scss";

const LoginPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await login({
        email: data.email,
        password: data.password,
      }).unwrap();

      if (result.success !== false) {
        if (result.token) {
          dispatch(saveApiToken(result.token));
        }
        toast.success('Welcome back! You have been logged in successfully.');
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
        <Button type="submit" loading={isLoading}>
          {isLoading ? 'Logging in...' : 'Log In'}
        </Button>
      </form>
    </div>
  );
};

export default LoginPage;
