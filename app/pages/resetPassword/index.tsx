import { useNavigate } from "react-router";
import Input from "components/Input";
import Button from "components/Button";
import Form from "components/Form";
import FormItem from "components/FormItem";
import { resetPasswordSchema, type ResetPasswordFormData } from "utils/validation";
import "./ResetPassword.scss";

const ResetPasswordPage = () => {
  const navigate = useNavigate();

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

      <Form
        onSubmit={onSubmit as any}
        schema={resetPasswordSchema}
        className="reset-password-form"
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
          label="New Password"
          required
          name="password"
        >
          <Input
            size="large"
            type="password"
            placeholder="Enter your new password"
          />
        </FormItem>

        <Button type="submit">
          Set new password
        </Button>
      </Form>
    </div>
  );
};

export default ResetPasswordPage;
