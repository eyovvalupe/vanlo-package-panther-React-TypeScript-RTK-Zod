import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import Input from "components/Input";
import Button from "components/Button";
import { Link, useNavigate } from "react-router";
import { useForgotPasswordMutation } from "../../api/authApi";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "../../utils/validation";
import "./ForgotPassword.scss";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      const result = await forgotPassword({
        email: data.email,
      }).unwrap();

      if (result.success !== false) {
        toast.success('Reset password email sent.');
        navigate(`/reset-link?email=${encodeURIComponent(data.email)}`);
      }
    } catch {
      // Errors are automatically handled by baseQuery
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
        <Button type="submit" loading={isLoading}>
          {isLoading ? 'Sending...' : 'Send me a link'}
        </Button>
        <Link to="/login" className="forgot-password-login">or Sign in</Link>
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
