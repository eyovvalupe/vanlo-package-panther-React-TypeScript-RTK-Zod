import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "components/Input";
import Button from "components/Button";
import GoogleButton from "components/GoogleButton";
import { Checkbox } from "components";
import { useNavigate } from 'react-router'
import { signupSchema } from "../../utils/validation";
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
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<SignupFormWithTerms>({
    resolver: zodResolver(signupFormSchema),
  });

  const onSubmit = async (data: SignupFormWithTerms) => {
    try {
      console.log('Signup data:', data);
      // TODO: wire up authentication flow
      // Example: await signup(data.fullName, data.email, data.password);

      // Navigate to signup detail page on success
      navigate('/signup-detail');
    } catch (error) {
      console.error('Signup failed:', error);
      // TODO: Handle signup error (show toast, etc.)
    }
  };

  const handleGoogleSignup = () => {
    console.log('Google signup clicked');
    // TODO: wire up Google authentication
  };

  const acceptTerms = watch('acceptTerms');

  const handleTermsChange = (checked: boolean) => {
    setValue('acceptTerms', checked);
  };

  return (
    <div className="signup-card">
      <h2 className="signup-title">Sign Up</h2>

      <GoogleButton className="signup-google" onClick={handleGoogleSignup} />

      <div className="signup-divider"><span>or</span></div>

      <form onSubmit={handleSubmit(onSubmit)} className="signup-form">
        <Input
          size="large"
          label="Full name"
          type="text"
          required
          placeholder="Enter your full name"
          {...register('fullName')}
          error={errors.fullName?.message}
        />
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
          placeholder="Enter your password"
          {...register('password')}
          error={errors.password?.message}
        />
        <div className="checkbox-wrapper">
          <Checkbox
            label="Accept our Terms of Service and Privacy Policy"
            className="checkbox"
            checked={acceptTerms || false}
            onChange={handleTermsChange}
          />
          {errors.acceptTerms && (
            <span className="error-message" role="alert">
              {errors.acceptTerms.message}
            </span>
          )}
        </div>
        <Button type="submit" loading={isSubmitting}>
          {isSubmitting ? 'Creating Account...' : 'Sign Up'}
        </Button>
      </form>
    </div>
  );
};

export default SignupPage;
