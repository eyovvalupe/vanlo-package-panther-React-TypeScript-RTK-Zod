import { useNavigate, useSearchParams } from 'react-router';
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import Input from 'components/Input';
import Button from 'components/Button';
import Form from 'components/Form';
import FormItem from 'components/FormItem';
import { useResetPasswordMutation } from 'api/authApi';
import { resetPasswordSchema, type ResetPasswordFormData } from 'utils/validation';
import './ResetPassword.scss';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const token = searchParams.get('reset_password_token');

  useEffect(() => {
    if (!token) {
      toast.error('Invalid reset link. Please request a new password reset.');
      navigate('/forgot-password');
    }
  }, [token, navigate]);

  const onSubmit = async (data: ResetPasswordFormData) => {
    try {
      if (!token) {
        toast.error('Invalid reset link. Please request a new password reset.');
        return;
      }

      const result = await resetPassword({
        password: data.password,
        password_confirmation: data.confirmPassword,
        token: token,
      }).unwrap();

      if (result.success === true) {
        toast.success('Password reset successfully! You can now log in with your new password.');
        navigate('/login');
      } else {
        toast.error(result.message || 'Failed to reset password. Please try again.');
      }
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  return (
    <div className="reset-password-card">
      <h2 className="reset-password-title">Set new password</h2>

      <Form onSubmit={onSubmit} schema={resetPasswordSchema}>
        <FormItem label="Password" required name="password">
          <Input size="large" type="password" placeholder="Enter your password" />
        </FormItem>

        <FormItem label="Confirm Password" required name="confirmPassword">
          <Input size="large" type="password" placeholder="Enter your confirm password" />
        </FormItem>

        <Button type="submit" loading={isLoading}>
          Set new password
        </Button>
      </Form>
    </div>
  );
};

export default ResetPasswordPage;
