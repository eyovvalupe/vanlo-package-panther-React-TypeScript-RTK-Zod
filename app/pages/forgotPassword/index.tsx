import toast from "react-hot-toast";
import Input from "components/Input";
import Button from "components/Button";
import Form from "components/Form";
import FormItem from "components/FormItem";
import { Link, useNavigate } from "react-router";
import { useForgotPasswordMutation } from "api/authApi";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "utils/validation";
import "./ForgotPassword.scss";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      const result = await forgotPassword({
        email: data.email,
      }).unwrap();

      if (result.success !== false) {
        navigate(`/reset-link?email=${encodeURIComponent(data.email)}`);
      }
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  return (
    <div className="forgot-password-card">
      <h2 className="forgot-password-title">Forgot Password?</h2>

      <Form
        onSubmit={onSubmit as any}
        schema={forgotPasswordSchema}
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

        <Button type="submit" loading={isLoading}>
          Send me a link
        </Button>
        <Link to="/login" className="forgot-password-login">or Sign in</Link>
      </Form>
    </div>
  );
};

export default ForgotPasswordPage;
