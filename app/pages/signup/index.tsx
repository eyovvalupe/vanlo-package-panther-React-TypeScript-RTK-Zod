
import { z } from "zod";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { Input, Button, FormItem, Checkbox } from "components";
import Form from "components/Form";
import GoogleButton from "components/GoogleButton";
import { useSignupMutation } from "api/authApi";
import { signupSchema } from "utils/validation";
import "./Signup.scss";

// Extended schema for signup form with terms acceptance
const signupFormSchema = signupSchema.extend({
  acceptTerms: z.boolean().refine((val: boolean) => val === true, {
    message: "You must accept the Terms of Service and Privacy Policy"
  })
});

type SignupFormWithTerms = z.infer<typeof signupFormSchema>;

const SignupPage = () => {
  const navigate = useNavigate();
  const [signup, { isLoading }] = useSignupMutation();

  const onSubmit = async (data: SignupFormWithTerms) => {
    try {
      const result = await signup({
        email: data.email,
        password: data.password,
        full_name: data.fullName,
      }).unwrap();

      // Handle success - only if API call succeeds
      if (result.success !== false) {
        // Show success message and navigate
        toast.success('Account created successfully! Please complete your profile.');
        navigate('/signup-detail');
      }
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  const handleGoogleSignup = () => {
    console.log('Google signup clicked');
    // TODO: wire up Google authentication
  };

  return (
    <div className="signup-card">
      <h2 className="signup-title">Sign Up</h2>

      <GoogleButton className="signup-google" onClick={handleGoogleSignup} />

      <div className="signup-divider"><span>or</span></div>

      <Form
        onSubmit={onSubmit as any}
        schema={signupFormSchema}
        className="signup-form"
      >
        <FormItem
          label="Full name"
          required
          name="fullName"
        >
          <Input
            size="large"
            type="text"
            placeholder="Enter your full name"
          />
        </FormItem>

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
          label="Password"
          required
          name="password"
        >
          <Input
            size="large"
            type="password"
            placeholder="Enter your password"
          />
        </FormItem>

        <FormItem
          name="acceptTerms"
        >
          <Checkbox
            label="Accept our Terms of Service and Privacy Policy"
            className="checkbox"
          />
        </FormItem>

        <Button type="submit" loading={isLoading}>
          Sign Up
        </Button>
      </Form>
    </div>
  );
};

export default SignupPage;
