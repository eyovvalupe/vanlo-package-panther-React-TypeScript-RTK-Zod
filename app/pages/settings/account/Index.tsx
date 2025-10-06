import { useState, useRef } from 'react';
import { useNavigate } from 'react-router';
import CheckPasswordModal from 'components/CheckPasswordModal';
import Avatar from 'components/Avatar';
import ImportantIcon from 'assets/icons/ImportantIcon.svg';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import { useChangeUserInfoMutation, useForgotPasswordMutation } from 'api/authApi';
import toast from 'react-hot-toast';
import './Account.scss';
import { Button, Form, FormItem, Input, useNotificationHelpers } from 'components';
import ArrowBack from 'assets/icons/ArrowBack.svg';
import { Switch } from '@mui/material';
import { updatePersonalInfoSchema } from 'utils/validation';
import { emailSchema } from 'utils/validation';
import type { UseFormReturn } from 'react-hook-form';
import Selector from 'components/Selector';
import type { AccountFormData } from 'types/settings';
import clsx from 'clsx';

const AccountSettings = () => {
  const navigate = useNavigate();
  const userInfo = useSelector((state: RootState) => state.auth.user);
  const [changeUserInfo, { isLoading }] = useChangeUserInfoMutation();
  const [forgotPassword, { isLoading: forgotPasswordLoading }] = useForgotPasswordMutation();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [emailLabel, setEmailLabel] = useState(userInfo.unconfirmedEmail ? userInfo.unconfirmedEmail : userInfo.email);
  const formRef = useRef<UseFormReturn | null>(null);
  const [resError, setResError] = useState('');
  const [emailError, setEmailError] = useState('');

  const { showSuccess, showInfo } = useNotificationHelpers();

  const initialData = {
    email: userInfo.unconfirmedEmail ? userInfo.unconfirmedEmail : userInfo.email,
    firstName: userInfo.name.split(' ')[0],
    lastName: userInfo.name.split(' ')[1],
    timezone: 'est',
  };

  const [securitySettings, setSecuritySettings] = useState({
    emailVerification: false,
    authenticationApp: false,
    newLoginVerification: false,
  });

  const handleSecurityChange = (field: string, value: boolean) => {
    setSecuritySettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveChanges = async () => {
    const data = formRef.current?.getValues() as AccountFormData;

    if (
      data &&
      (data.email !== initialData.email ||
        data.firstName !== initialData.firstName ||
        data.lastName !== initialData.lastName)
    ) {
      await changeUserInfo({
        firstName: data.firstName,
        lastName: data.lastName,
      })
        .unwrap()
        .then((res) => {
          if (res.success) {
            toast.success('Profile has been updated!');
            setShowPasswordModal(false);
          }
        })
        .catch((err) => {
          console.error(err);
        });
    } else {
      toast.error('No info changed');
    }
  };

  const handleCheckPassword = async () => {
    await forgotPassword({
      email: userInfo.email,
    })
      .unwrap()
      .then((res) => {
        if (res.success) {
          showInfo(
            "Check your inbox (and spam folder if you don't see it",
            "We've sent a password reset link to your email."
          );
        }
      });
  };

  const handlePasswordSubmit = async (currentPassword: string) => {
    const data = formRef.current?.getValues();

    await changeUserInfo({
      email: data?.email,
      password: currentPassword,
    })
      .unwrap()
      .then((res) => {
        if (res.success) {
          showSuccess('Please verify your email to continue shipping', 'Your email was updated successfully');
          setShowPasswordModal(false);
        }
      })
      .catch((err) => {
        if (Object.keys(err.data?.errors)[0] == 'password') {
          setResError(err.data.message);
        }
        if (Object.keys(err.data?.errors)[0] == 'email') {
          setShowPasswordModal(false);
          setTimeout(() => {
            setEmailError('Email already exists');
          }, 500);
        }
      });
  };

  const resendVerifyEmail = async () => {
    const data = formRef.current?.getValues();

    await changeUserInfo({
      email: data?.email,
    })
      .unwrap()
      .then((res) => {
        if (res.success) {
          showInfo(
            "Check your inbox (and spam folder if you don't see it",
            "We've resent a verify email to your email."
          );
        }
      })
      .catch((err) => {
        setResError(err.data.message);
      });
  };

  const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
    formRef.current?.setValue('email', e.currentTarget.value);
    setEmailError('');
    setEmailLabel(e.currentTarget.value);
  };

  const handleSaveEmail = () => {
    const result = emailSchema.safeParse(emailLabel);
    if (result.success) {
      formRef.current?.setValue('email', emailLabel);
      setShowPasswordModal(true);
    } else setEmailError(result.error.issues[0].message);
  };

  return (
    <div className="account-settings-page">
      {/* Header */}
      <div className="account-header">
        <div className="header-left" onClick={() => navigate('/settings')}>
          <img src={ArrowBack} alt="" />
          <div className="page-title">Account Settings</div>
        </div>
        <Avatar isOnline={false} username={'A'} />
      </div>

      <div className="settings-content">
        {/* Personal Information Section */}
        <Form
          ref={formRef}
          onSubmit={handleSaveChanges}
          schema={updatePersonalInfoSchema}
          className="settings-section"
          defaultValues={initialData}
        >
          <div className="section-title">Personal Information</div>

          <div className="form-group">
            <div className="field-label">Email Address</div>
            <div className="email-edit-field">
              <div className="email-field">
                <FormItem name="email" error={emailError}>
                  <Input className="email-input" onInput={handleInput} inputValue={emailLabel} />
                </FormItem>
                <Button
                  disabled={
                    !!(
                      userInfo.email === emailLabel ||
                      (userInfo.unconfirmedEmail && userInfo.unconfirmedEmail === emailLabel)
                    )
                  }
                  onClick={handleSaveEmail}
                  className={clsx('edit-email-button', { 'button-margin': emailError })}
                >
                  Update Email
                </Button>
              </div>
              <div
                className={clsx('verified-chip', {
                  hidden:
                    userInfo.email !== emailLabel &&
                    userInfo.unconfirmedEmail &&
                    userInfo.unconfirmedEmail !== emailLabel,
                })}
              >
                {userInfo.unconfirmedEmail && emailLabel == userInfo.unconfirmedEmail ? (
                  <span>
                    <strong>Not verified yet.&nbsp;</strong>
                    <p onClick={resendVerifyEmail}>Send</p>&nbsp;email verification link again.
                  </span>
                ) : emailLabel == userInfo.email ? (
                  'Verified'
                ) : (
                  ''
                )}
              </div>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <FormItem label="First Name" required name="firstName">
                <Input type="text" className="name-input" />
              </FormItem>
            </div>

            <div className="form-group">
              <FormItem label="Last Name" required name="lastName">
                <Input type="text" className="name-input" />
              </FormItem>
            </div>

            <div className="form-group timezone">
              <FormItem name="timezone">
                <Selector
                  className="timezone-selector"
                  name="timezone"
                  radius={true}
                  options={[
                    { value: 'est', label: 'Eastern Time - New York' },
                    { value: 'cst', label: 'Central Time - Chicago' },
                    { value: 'mst', label: 'Mountain Time - Denver' },
                    { value: 'pst', label: 'Pacific Time - Los Angeles' },
                  ]}
                />
              </FormItem>
            </div>
          </div>

          <div className="save-button-container">
            <Button loading={isLoading} type="submit" className="save-button">
              Save Changes
            </Button>
          </div>
        </Form>
        {/* Password Section */}
        <div className="settings-section">
          <div className="section-title-2">Password</div>
          <div className="section-description-2">Receive an email to reset your password:</div>
          <Button onClick={handleCheckPassword} className="change-password-button" loading={forgotPasswordLoading}>
            Change Password
          </Button>
        </div>

        {/* Security Section */}
        <div className="settings-section">
          <div className="security-header">
            <div className="section-title-2">Security</div>
            <div className="section-description-2">
              Ensure your account cannot be accessed by anyone but you.{' '}
              <span className="learn-more-link">Learn more here.</span>
            </div>
          </div>

          <div className="security-options">
            <div className="security-option">
              <div className="option-content">
                <Switch
                  checked={securitySettings.emailVerification}
                  onChange={(e) => handleSecurityChange('emailVerification', e.target.checked)}
                  className="security-switch"
                />
                <div className="option-title">Email Verification</div>
                <div className="option-description">Receive verification codes via email</div>
              </div>
            </div>

            <div className="security-option">
              <div className="option-content">
                <Switch
                  checked={securitySettings.authenticationApp}
                  onChange={(e) => handleSecurityChange('authenticationApp', e.target.checked)}
                  className="security-switch"
                />
                <div className="option-title">Authentication App</div>
                <div className="option-description">Receive verification codes via a 3rd-party authentication app</div>
              </div>
            </div>

            <div className="security-option">
              <div className="option-content">
                <Switch
                  checked={securitySettings.newLoginVerification}
                  onChange={(e) => handleSecurityChange('newLoginVerification', e.target.checked)}
                  className="security-switch"
                />
                <div className="option-title">New Login Verification</div>
                <div className="option-description">
                  Receive verification codes via email when your account is accessed by a new device
                </div>
                <div className="option-right">
                  <img src={ImportantIcon} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Change Password Modal */}
      <CheckPasswordModal
        open={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        onSubmit={handlePasswordSubmit}
        error={resError}
        loading={isLoading}
      />
    </div>
  );
};

export default AccountSettings;
