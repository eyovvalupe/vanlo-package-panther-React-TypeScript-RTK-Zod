import { useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import type { UseFormReturn } from 'react-hook-form';
import { useForgotPasswordMutation } from 'api/authApi';
import { forgotPasswordSchema } from 'utils/validation';
import { FormItem, Form, Button, Input } from 'components';
import './ForgotPassword.scss';
import type { ForgotPassword } from 'types/auth';

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();
  const formRef = useRef<UseFormReturn | null>(null);

  const onSubmit = async () => {
    try {
      const data = formRef.current?.getValues();
      const submitData: ForgotPassword = {
        email: data?.email,
      };
      const result = await forgotPassword(submitData).unwrap();

      if (result.success === true) {
        navigate(`/reset-link?email=${encodeURIComponent(data?.email)}`);
      }
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  return (
    <div className="forgot-password-card">
      <h2 className="forgot-password-title">Forgot Password?</h2>

      <Form ref={formRef} onSubmit={onSubmit} schema={forgotPasswordSchema}>
        <FormItem label="Email" required name="email">
          <Input size="large" type="email" placeholder="Enter your email" />
        </FormItem>

        <Button type="submit" loading={isLoading}>
          Send me a link
        </Button>
        <Link to="/login" className="forgot-password-login">
          or Sign in
        </Link>
      </Form>
    </div>
  );
};

export default ForgotPasswordPage;
