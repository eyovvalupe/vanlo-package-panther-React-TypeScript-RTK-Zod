import React from "react";
import toast from "react-hot-toast";
import Button from "components/Button";
import { useNavigate, useSearchParams } from "react-router";
import { useForgotPasswordMutation } from "../../api/authApi";
import "./ResetLink.scss";

const ResetLinkPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');
  const [forgotPassword] = useForgotPasswordMutation();

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    // TODO: wire up authentication flow
  };

  const onBackToLogin = () => {
    navigate("/login");
  };

  const handleResend = async () => {
    if (!email) {
      toast.error('Email not found. Please go back to forgot password page.');
      return;
    }

    try {
      const result = await forgotPassword({
        email: email,
      }).unwrap();

      if (result.success === true) {
        toast.success('Reset password email sent again.');
      }
    } catch {
      // Errors are automatically handled by baseQuery
    }
  };

  return (
    <div className="reset-link-card">
      <h2 className="reset-link-title">Reset link sent</h2>

      <div className="reset-link-description">
        An email containing a password reset link has been sent to you. If you don't see the email, check your spam/junk folder.
      </div>

      <form onSubmit={handleSubmit} className="reset-link-form">
        <Button type="submit" onClick={onBackToLogin}>Back to login</Button>
      </form>

      <div className="reset-link-footer">
        <div className="reset-link-detail">This link will be expired in <strong>1 hour</strong></div>
        <div className="reset-link-detail">Email not received? <span onClick={handleResend} className="reset-link-resend">Resend</span> or contact the <span>&lt;email&gt;</span>
        </div>
      </div>
    </div>
  );
};

export default ResetLinkPage;
