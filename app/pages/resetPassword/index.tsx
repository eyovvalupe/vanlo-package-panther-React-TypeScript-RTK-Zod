import React from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import GoogleButton from "../../components/GoogleButton";
import AuthFrame from "../../container/AuthFrame";
import { Link } from "react-router";
import "./ResetPassword.scss";

const ResetPasswordPage = () => {
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    // TODO: wire up authentication flow
  };

  return (
    <AuthFrame>
      <div className="reset-password-card">
        <h2 className="reset-password-title">Set new password</h2>

        <form onSubmit={handleSubmit} className="reset-password-form">
          <Input label="Email" type="email" required placeholder="Enter your email" />
          <Input label="Password" type="password" required placeholder="Password" />
          <Button type="submit">Set new password</Button>
        </form>
      </div>
    </AuthFrame>
  );
};

export default ResetPasswordPage;


