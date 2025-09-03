import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import Input from "components/Input";
import Button from "components/Button";
import { resetPasswordSchema, type ResetPasswordFormData } from "../../utils/validation";
import "./ResetPassword.scss";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    try {
      console.log('Reset password data:', data);
      // TODO: wire up reset password flow
      // Example: await resetPassword(data.email, data.password);

      // Navigate to login page on success
      navigate("/login");
    } catch (error) {
      console.error('Reset password failed:', error);
      // TODO: Handle error (show toast, etc.)
    }
  };

  return (
    <div className="reset-password-card">
      <h2 className="reset-password-title">Set new password</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="reset-password-form">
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
          label="New Password"
          type="password"
          required
          placeholder="Enter your new password"
          {...register('password')}
          error={errors.password?.message}
        />
        <Button type="submit" loading={isSubmitting}>
          {isSubmitting ? 'Setting Password...' : 'Set new password'}
        </Button>
      </form>
    </div>
  );
};

export default ResetPasswordPage;
