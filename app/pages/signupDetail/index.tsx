import { z } from 'zod';
import { useState } from 'react';
import Input from 'components/Input';
import Button from 'components/Button';
import { Checkbox, Flex, PhoneNumberInput } from 'components';
import Form from 'components/Form';
import FormItem from 'components/FormItem';
import { useNavigate } from 'react-router';
import { useOnboardingMutation } from 'api/authApi';
import { signupDetailSchema } from 'utils/validation';
import type { SignupDetailFormData } from 'utils/validation';
import type { SubmitHandler, FieldValues } from 'react-hook-form';
import services from 'data/services';
import './SignupDetail.scss';

// Extended schema for signup detail form with return address option
const signupDetailFormSchema = signupDetailSchema.extend({
  useReturnAddress: z.boolean().optional(),
});

const SignupDetailPage = () => {
  const navigate = useNavigate();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [onboarding, { isLoading }] = useOnboardingMutation();
  const defaultValues = {
    address: '',          // default empty string
    apartment: '',        // optional
    city: '',
    state: '',
    zipcode: '',
    useReturnAddress: false, // checkbox default false
    phoneNumber: '',      // default empty string for PhoneNumberInput
  };

  const onSubmit = async (data: SignupDetailFormData) => {
    try {
      const formData = {
        phone: phoneNumber,
        address: data.address,
        address_2: data.apartment,
        city: data.city,
        state: data.state,
        zipcode: data.zipcode,
        use_as_return_address: data.useReturnAddress,
      };

      await onboarding(formData).unwrap();

    } catch (error) {
      console.error('Profile completion failed:', error);
      // Errors are automatically handled by baseQuery
    }
  };

  const onGoBack = () => {
    navigate('/signup');
  };

  return (
    <div className="signup-detail-card">
      <div className="signup-side-wrapper">
        <h2 className="signup-detail-title">Let's Get Started</h2>

        <Form onSubmit={onSubmit as SubmitHandler<FieldValues>} schema={signupDetailFormSchema} defaultValues={defaultValues}>
          <FormItem name="address" label="Address" required>
            <Input size="large" type="text" placeholder="Address" />
          </FormItem>

          <FormItem name="apartment">
            <Input size="large" type="text" placeholder="App/ Unit/ Suit/ etc (optional)" />
          </FormItem>

          <Flex row gap={10}>
            <FormItem name="city">
              <Input size="large" type="text" placeholder="City" />
            </FormItem>

            <FormItem name="state">
              <Input size="large" type="text" placeholder="State" />
            </FormItem>

            <FormItem name="zipcode" className="keep-layout">
              <Input size="large" type="text" placeholder="Zipcode" />
            </FormItem>
          </Flex>

          <FormItem name="useReturnAddress">
            <Checkbox label="Use this address as the return address" className="checkbox" />
          </FormItem>

          <FormItem name="phoneNumber" label="Phone Number" required>
            <PhoneNumberInput
              size="large"
              value={phoneNumber}
              onChange={setPhoneNumber}
              placeholder="Enter phone number"
              defaultCountry="us"
            />
          </FormItem>

          <Flex style={{ width: '100%' }}>
            <Button onClick={onGoBack} className="outline" style={{ flex: 0.7 }}>
              Back
            </Button>
            <Button type="submit" loading={isLoading} style={{ flex: 1 }}>
              Get Started
            </Button>
          </Flex>
        </Form>
      </div>
      <div className="signup-side-wrapper left-side">
        <div className="service-title">What we do?</div>
        <div className="service-detail-wrapper">
          {services.map((service, index) => (
            <div className="service-item-wrapper" key={index}>
              <img src={service.icon} width={40} height={40} alt="icon" />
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
