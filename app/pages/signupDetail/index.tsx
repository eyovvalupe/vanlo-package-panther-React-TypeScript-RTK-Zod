import { z } from "zod";
import Input from "components/Input";
import Button from "components/Button";
import { Checkbox, Flex } from "components";
import Form from "components/Form";
import FormItem from "components/FormItem";
import { useNavigate } from 'react-router'
import { signupDetailSchema } from "utils/validation";
import services from 'data/services';
import "./SignupDetail.scss";

// Extended schema for signup detail form with return address option
const signupDetailFormSchema = signupDetailSchema.extend({
  useReturnAddress: z.boolean().optional()
});

type SignupDetailFormWithOptions = z.infer<typeof signupDetailFormSchema>;

const SignupDetailPage = () => {
  const navigate = useNavigate();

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

  return (
    <div className="signup-detail-card">
      <div className="signup-side-wrapper">
        <h2 className="signup-detail-title">Let's Get Started</h2>

        <Form
          onSubmit={onSubmit as any}
          schema={signupDetailFormSchema}
        >
          <FormItem
            name="address"
            label="Address"
            required
          >
            <Input
              size="large"
              type="text"
              placeholder="Address"
            />
          </FormItem>

          <FormItem name="apartment">
            <Input
              size="large"
              type="text"
              placeholder="App/ Unit/ Suit/ etc (optional)"
            />
          </FormItem>

          <Flex row gap={10}>
            <FormItem name="city">
              <Input
                size="large"
                type="text"
                placeholder="City"
              />
            </FormItem>

            <FormItem name="state">
              <Input
                size="large"
                type="text"
                placeholder="State"
              />
            </FormItem>

            <FormItem name="zipcode" className="keep-layout">
              <Input
                size="large"
                type="text"
                placeholder="Zipcode"
              />
            </FormItem>
          </Flex>

          <FormItem name="useReturnAddress">
            <Checkbox
              label="Use this address as the return address"
              className="checkbox"
            />
          </FormItem>

          <FormItem
            name="phoneNumber"
            label="Phone Number"
            required
          >
            <Input
              size="large"
              type="text"
              placeholder="+1 (XXX) XXX XXXX"
            />
          </FormItem>

          <Flex style={{width: '100%'}}>
            <Button onClick={onGoBack} className="outline" style={{flex: 0.7}}>Back</Button>
            <Button type="submit" style={{flex: 1}}>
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
