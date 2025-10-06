import { useRef } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import services from 'data/services';
import type { UseFormReturn } from 'react-hook-form';
import { reset } from 'features/auth/authSlice';
import { useGetCurrentUserQuery, useOnboardingMutation } from 'api/authApi';
import { signupDetailSchema } from 'utils/validation';
import { Checkbox, Flex, PhoneNumberInput, Input, Button, FormItem, Form } from 'components';
import type { AppDispatch } from 'store';
import type { Onboarding, SignupDetailData } from 'types/auth';
import { z } from 'zod';
import './SignupDetail.scss';

// Extended schema for signup detail form with return address option
const signupDetailFormSchema = signupDetailSchema.extend({
  useReturnAddress: z.boolean().optional(),
});

const SignupDetailPage = () => {
  const naviage = useNavigate();
  const formRef = useRef<UseFormReturn | null>(null);
  const { refetch: getCurrentUser } = useGetCurrentUserQuery();
  const dispatch = useDispatch<AppDispatch>();
  const [onboarding, { isLoading }] = useOnboardingMutation();
  const defaultValues = {
    address: '', // default empty string
    apartment: '', // optional
    city: '',
    state: '',
    zipcode: '',
    useReturnAddress: true, // checkbox default false
    phoneNumber: '', // default empty string for PhoneNumberInput
  };

  const onSubmit = async () => {
    const data = formRef.current?.getValues() as SignupDetailData;

    try {
      const formData: Onboarding = {
        phoneNumber: data?.phoneNumber,
        address: data?.address,
        address2: data?.apartment,
        city: data?.city,
        state: data?.state,
        zipcode: data?.zipcode,
        useAsReturnAddress: data?.useReturnAddress,
      };

      await onboarding(formData)
        .unwrap()
        .then((res) => {
          if (res.success) {
            getCurrentUser();
            naviage('/');
          }
        });
    } catch (error) {
      console.error('Profile completion failed:', error);
    }
  };

  const onGoBack = () => {
    dispatch(reset());
  };

  return (
    <div className="signup-detail-card">
      <div className="signup-side-wrapper">
        <h2 className="signup-detail-title">Let's Get Started</h2>

        <Form ref={formRef} onSubmit={onSubmit} schema={signupDetailFormSchema} defaultValues={defaultValues}>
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
            <Checkbox label="Save this for my From Shipping Address" className="checkbox" />
          </FormItem>

          <FormItem name="phoneNumber" label="Phone Number" required>
            <PhoneNumberInput
              size="large"
              placeholder="Enter phone number"
              defaultCountry="us"
              onChange={(value: string) => formRef.current?.setValue('phoneNumber', value)}
            />
          </FormItem>

          <Flex style={{ width: '100%' }}>
            <Button onClick={onGoBack} className="outline signup" style={{ flex: 0.7 }}>
              Back
            </Button>
            <Button type="submit" className="signup" loading={isLoading} style={{ flex: 1 }}>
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
