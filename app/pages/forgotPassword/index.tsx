import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "components/Input";
import Button from "components/Button";
import { Link, useNavigate } from "react-router";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "../../utils/validation";
import "./ForgotPassword.scss";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      console.log('Forgot password data:', data);
      // TODO: wire up forgot password flow
      // Example: await sendResetLink(data.email);

      // Navigate to reset link sent page
      navigate("/reset-link");
    } catch (error) {
      console.error('Send reset link failed:', error);
      // TODO: Handle error (show toast, etc.)
    }
  };

  return (
    <div className="forgot-password-card">
      <h2 className="forgot-password-title">Forgot Password?</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="forgot-password-form">
        <Input
          size="large"
          label="Email"
          type="email"
          required
          placeholder="Enter your email"
          {...register('email')}
          error={errors.email?.message}
        />
        <Button type="submit" loading={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send me a link'}
        </Button>
        <Link to="/login" className="forgot-password-login">or Sign in</Link>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
