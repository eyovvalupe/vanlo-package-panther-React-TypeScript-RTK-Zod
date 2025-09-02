import React from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import GoogleButton from "../../components/GoogleButton";
import AuthFrame from "../../container/AuthFrame";
import { Link } from "react-router";
import "./Login.scss";

const LoginPage = () => {
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    // TODO: wire up authentication flow
  };

  return (
    <AuthFrame>
      <div className="login-card">
        <h2 className="login-title">Welcome back</h2>

        <GoogleButton className="login-google" />

        <div className="login-divider"><span>or</span></div>

        <form onSubmit={handleSubmit} className="login-form">
          <Input label="Email" type="email" required placeholder="Enter your email" />
          <Input label="Password" type="password" required placeholder="Password" />
          <Link to="/forgot-password" className="login-forgot">Forgot password?</Link>
          <Button type="submit">Log In</Button>
        </form>
      </div>
    </AuthFrame>
  );
};

export default LoginPage;


