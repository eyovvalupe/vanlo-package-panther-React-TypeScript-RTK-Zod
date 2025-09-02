import React from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import AuthFrame from "../../container/AuthFrame";
import { Link, useNavigate } from "react-router";
import "./ForgotPassword.scss";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    // TODO: wire up authentication flow
  };

  const onSendLink = () => {
    navigate("/reset-link");
  }

  return (
    <AuthFrame>
      <div className="forgot-password-card">
        <h2 className="forgot-password-title">Forgot Password?</h2>

        <form onSubmit={handleSubmit} className="forgot-password-form">
          <Input label="Email" type="email" required placeholder="Enter your email" />
          <Button type="submit" onClick={onSendLink}>Send me a link</Button>
          <Link to="/login" className="forgot-password-login">or Sign in</Link>
        </form>
      </div>
    </AuthFrame>
  );
};

export default ForgotPasswordPage;


