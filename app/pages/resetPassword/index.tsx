import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { UseFormReturn } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useResetPasswordMutation } from 'api/authApi';
import { resetPasswordSchema } from 'utils/validation';
import { Button, Input, Form, FormItem } from 'components';
import type { ResetPassword, ResetPasswordData } from 'types/auth';
import './ResetPassword.scss';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const formRef = useRef<UseFormReturn | null>(null);

  const token = searchParams.get('reset_password_token');

  useEffect(() => {
    if (!token) {
      toast.error('Invalid reset link. Please request a new password reset.');
      navigate('/forgot-password');
    }
  }, [token, navigate]);

  const onSubmit = async () => {
    try {
      const data = formRef.current?.getValues() as ResetPasswordData;
      const submitData: ResetPassword = {
        password: data?.password,
        passwordConfirmation: data?.confirmPassword,
        token: token ?? undefined,
      };
      if (!token) {
        toast.error('Invalid reset link. Please request a new password reset.');
        return;
      }

      const result = await resetPassword(submitData).unwrap();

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

      <Form ref={formRef} onSubmit={onSubmit} schema={resetPasswordSchema}>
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
