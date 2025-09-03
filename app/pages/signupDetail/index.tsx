import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Input from "components/Input";
import Button from "components/Button";
import { Checkbox, Flex } from "components";
import { useNavigate } from 'react-router'
import { signupDetailSchema } from "../../utils/validation";
import services from 'data/services';
import "./SignupDetail.scss";

// Extended schema for signup detail form with return address option
const signupDetailFormSchema = signupDetailSchema.extend({
  useReturnAddress: z.boolean().optional()
});

type SignupDetailFormWithOptions = z.infer<typeof signupDetailFormSchema>;

const SignupDetailPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<SignupDetailFormWithOptions>({
    resolver: zodResolver(signupDetailFormSchema),
  });

  const onSubmit = async (data: SignupDetailFormWithOptions) => {
    try {
      console.log('Signup detail data:', data);
      // TODO: wire up user profile completion
      // Example: await completeProfile(data);

      // Navigate to dashboard or success page
      navigate('/dashboard'); // or wherever you want to redirect
    } catch (error) {
      console.error('Profile completion failed:', error);
      // TODO: Handle error (show toast, etc.)
    }
  };

  const onGoBack = () => {
    navigate('/signup')
  };

  const useReturnAddress = watch('useReturnAddress');

  const handleReturnAddressChange = (checked: boolean) => {
    setValue('useReturnAddress', checked);
  };

  return (
    <div className="signup-detail-card">
      <div className="signup-side-wrapper">
        <h2 className="signup-detail-title">Let's Get Started</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="signup-detail-form">
          <Input
            size="large"
            label="Address"
            type="text"
            required
            placeholder="Address"
            {...register('address')}
            error={errors.address?.message}
          />
          <Input
            size="large"
            type="text"
            placeholder="App/ Unit/ Suit/ etc (optional)"
            {...register('apartment')}
            error={errors.apartment?.message}
          />
          <Flex row gap={10} style={{ marginBottom: 24 }}>
            <Input
              size="large"
              type="text"
              placeholder="City"
              {...register('city')}
              error={errors.city?.message}
            />
            <Input
              size="large"
              type="text"
              placeholder="State"
              {...register('state')}
              error={errors.state?.message}
            />
            <Input
              size="large"
              type="text"
              placeholder="Zipcode"
              {...register('zipcode')}
              error={errors.zipcode?.message}
            />
          </Flex>
          <Checkbox
            label="Use this address as the return address"
            className="checkbox"
            checked={useReturnAddress || false}
            onChange={handleReturnAddressChange}
          />
          <Input
            size="large"
            label="Phone Number"
            type="text"
            placeholder="+1 (XXX) XXX XXXX"
            {...register('phoneNumber')}
            error={errors.phoneNumber?.message}
          />
          <Flex style={{width: '100%'}}>
            <Button onClick={onGoBack} className="outline" style={{flex: 0.7}}>Back</Button>
            <Button type="submit" loading={isSubmitting} style={{flex: 1}}>
              {isSubmitting ? 'Creating Account...' : 'Get Started'}
            </Button>
          </Flex>
        </form>
      </div>
      <div className="signup-side-wrapper left-side">
        <div className="service-title">What we do?</div>
        <div className="service-detail-wrapper">
          {services.map((service, index) => (
            <div className="service-item-wrapper" key={index}>
              <img src={service.icon} width={40} height={40} alt="icon"/>
              <div className="service-title">{service.title}</div>
              <div className="service-description">{service.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SignupDetailPage;
