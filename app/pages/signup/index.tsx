import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import Input from "components/Input";
import Button from "components/Button";
import GoogleButton from "components/GoogleButton";
import { Checkbox } from "components";
import { useSignupMutation } from "../../api/authApi";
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
  const [signup, { isLoading }] = useSignupMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<SignupFormWithTerms>({
    resolver: zodResolver(signupFormSchema),
  });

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
        <Button type="submit" loading={isLoading}>
          {isLoading ? 'Creating Account...' : 'Sign Up'}
        </Button>
      </form>
    </div>
  );
};

export default SignupPage;
