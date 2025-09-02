import React from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import GoogleButton from "../../components/GoogleButton";
import AuthFrame from "../../container/AuthFrame";
import { Checkbox } from "components";
import { useNavigate } from 'react-router'
import "./Signup.scss";

const SignupPage = () => {
  const navigate = useNavigate();
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    // TODO: wire up authentication flow
  };

  const onSignup = () => {
    navigate('/signup-detail')
  }

  return (
    <AuthFrame>
      <div className="signup-card">
        <h2 className="signup-title">Sign Up</h2>

        <GoogleButton className="signup-google" />

        <div className="signup-divider"><span>or</span></div>

        <form onSubmit={handleSubmit} className="signup-form">
          <Input label="Full name" type="text" required placeholder="Enter your full name" />
          <Input label="Email" type="email" required placeholder="Enter your email" />
          <Input label="Password" type="password" required placeholder="Password" />
          <Checkbox label="Accept our Terms of Service and Privacy Policy" className="checkbox"></Checkbox>
          <Button onClick={onSignup}>Sign Up</Button>
        </form>
      </div>
    </AuthFrame>
  );
};

export default SignupPage;


