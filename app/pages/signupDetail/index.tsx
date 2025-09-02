import React from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import AuthFrame from "../../container/AuthFrame";
import { Checkbox, Flex } from "components";
import { useNavigate } from 'react-router'
import services from '../../data/services';
import "./SignupDetail.scss";

const SignupDetailPage = () => {
  const navigate = useNavigate();
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    // TODO: wire up authentication flow
  };

  const onSignup = () => {
    navigate('/signup-detail')
  }

  const onGoBack = () => {
    navigate('/signup')
  }

  return (
    <AuthFrame>
      <div className="signup-detail-card">
        <div className="signup-side-wrapper">
          <h2 className="signup-detail-title">Let's Get Started</h2>

          <form onSubmit={handleSubmit} className="signup-detail-form">
            <Input label="Address" type="text" required placeholder="Address" />
            <Input type="text" placeholder="App/ Unit/ Suit/ etc (optional)" />
            <Flex row gap={10} style={{ marginBottom: 24 }}>
              <Input type="text" placeholder="City" />
              <Input type="text" placeholder="State" />
              <Input type="text" placeholder="Zipcode" />
            </Flex>
            <Checkbox label="Use this address as the return address" className="checkbox" />
            <Input label="Phone Number" type="text" placeholder="+1 (XXX) XXX XXXX" />
            <Flex style={{width: '100%'}}>
              <Button onClick={onGoBack} className="outline" style={{flex: 0.7}}>Back</Button>
              <Button onClick={onSignup} style={{flex: 1}}>Get Started</Button>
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
    </AuthFrame>
  );
};

export default SignupDetailPage;


