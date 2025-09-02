import React from "react";
import Button from "../../components/Button";
import AuthFrame from "../../container/AuthFrame";
import { useNavigate } from "react-router";
import "./ResetLink.scss";

const ResetLinkPage = () => {
  const navigate = useNavigate();

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    // TODO: wire up authentication flow
  };

  const onBackToLogin = () => {
    navigate("/reset-password");
  }

  return (
    <AuthFrame>
      <div className="reset-link-card">
        <h2 className="reset-link-title">Reset link sent</h2>

        <div className="reset-link-description">An email containing a password reset link has been sent to you. If you don't see the email, check your spam/junk folder.</div>
        <form onSubmit={handleSubmit} className="reset-link-form">
          <Button type="submit" onClick={onBackToLogin}>Back to login</Button>
        </form>
        <div className="reset-link-detail">This link will be expired in <strong>1 hour</strong></div>
        <div className="reset-link-detail">Email not received? <span>Resend</span> or contact the <span>&lt;email&gt;</span></div>
      </div>
    </AuthFrame>
  );
};

export default ResetLinkPage;


