import { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Switch,
  Select,
  MenuItem,
  FormControl,
  Chip,
  IconButton,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router';
import ChangePasswordModal from 'components/ChangePasswordModal';
import Avatar from 'components/Avatar';
import ImportantIcon from 'assets/icons/ImportantIcon.svg';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import { useChangeUserInfoMutation, useCheckPasswordMutation } from 'api/authApi';
import { useForgotPasswordMutation } from 'api/authApi';
import toast from 'react-hot-toast';
import './Account.scss';

const AccountSettings = () => {
  const navigate = useNavigate();
  const userInfo = useSelector((state: RootState) => state.auth.user) as { email: string; name: string };
  const [changeUserInfo, { isLoading }] = useChangeUserInfoMutation();
  const [checkPassword] = useCheckPasswordMutation();
  const [forgotPassword, { isLoading: forgotPasswordLoading }] = useForgotPasswordMutation();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [formData, setFormData] = useState({
    email: userInfo.email,
    firstName: userInfo.name.split(' ')[0],
    lastName: userInfo.name.split(' ')[1],
    timezone: 'Eastern Time - New York',
  });

  const [securitySettings, setSecuritySettings] = useState({
    emailVerification: false,
    authenticationApp: false,
    newLoginVerification: false,
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSecurityChange = (field: string, value: boolean) => {
    setSecuritySettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveChanges = async () => {
    setShowPasswordModal(true);
  };

  const handleUpdateEmail = () => {
    setIsEditingEmail(false);
  };

  const handlePasswordModalClose = () => {
    setShowPasswordModal(false);
  };

  const handleChangePassword = async () => {
    await forgotPassword({
      email: userInfo.email,
    })
      .unwrap()
      .then((res) => {
        if (res.success) {
          toast.success('Reset password email sent');
        }
      });
  };

  const handlePasswordSubmit = async (currentPassword: string) => {
    await checkPassword({
      password: currentPassword,
    })
      .unwrap()
      .then(async (res) => {
        if (res.success) {
          await changeUserInfo(formData)
            .unwrap()
            .then((res) => {
              if (res.success) {
                toast.success(res.message);
                setShowPasswordModal(false);
              } else {
                toast.error(res.message);
              }
            });
        }
      });
  };

  const handleEditEmail = () => {
    setIsEditingEmail(true);
  };

  const handleSaveEmail = () => {
    handleUpdateEmail();
    console.log('Saving email:', formData.email);
  };

  const handleCancelEmailEdit = () => {
    setFormData((prev) => ({ ...prev, email: userInfo.email }));
    setIsEditingEmail(false);
  };

  return (
    <Box className="account-settings-page">
      {/* Header */}
      <Box className="account-header">
        <Box className="header-left">
          <IconButton onClick={() => navigate('/settings')} className="back-button">
            <ArrowBack />
          </IconButton>
          <Typography variant="h4" className="page-title">
            Account Settings
          </Typography>
        </Box>
        <Avatar isOnline={false} username={'A'} />
      </Box>

      <Box className="settings-content">
        {/* Personal Information Section */}
        <Paper className="settings-section">
          <Typography variant="h6" className="section-title">
            Personal Information
          </Typography>

          <Box className="form-group">
            <Typography variant="body2" className="field-label">
              Email Address
            </Typography>
            {!isEditingEmail ? (
              <>
                <Box className="email-field">
                  <Typography variant="body1" className="email-value">
                    {formData.email}
                  </Typography>
                  <Button variant="contained" size="small" onClick={handleEditEmail} className="edit-email-button">
                    Update Email
                  </Button>
                </Box>
                <Chip label="Verified" color="success" size="small" className="verified-chip" />
              </>
            ) : (
              <Box className="email-edit-field">
                <TextField
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  variant="outlined"
                  size="small"
                  fullWidth
                  className="email-input"
                />
                <Box className="email-actions">
                  <Button variant="outlined" size="small" onClick={handleCancelEmailEdit} className="cancel-button">
                    Cancel
                  </Button>
                  <Button variant="contained" size="small" onClick={handleSaveEmail} className="save-email-button">
                    Save
                  </Button>
                </Box>
              </Box>
            )}
          </Box>

          <Box className="form-row">
            <Box className="form-group">
              <Typography variant="body2" className="field-label">
                First Name <span>*</span>
              </Typography>
              <TextField
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                variant="outlined"
                size="small"
                className="name-input"
                fullWidth
              />
            </Box>

            <Box className="form-group">
              <Typography variant="body2" className="field-label">
                Last Name <span>*</span>
              </Typography>
              <TextField
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                variant="outlined"
                size="small"
                className="name-input"
                fullWidth
              />
            </Box>

            <Box className="form-group">
              <Typography variant="body2" className="field-label">
                Timezone
              </Typography>
              <FormControl fullWidth size="small" className="form-input">
                <Select value={formData.timezone} onChange={(e) => handleInputChange('timezone', e.target.value)}>
                  <MenuItem value="Eastern Time - New York">Eastern Time - New York</MenuItem>
                  <MenuItem value="Central Time - Chicago">Central Time - Chicago</MenuItem>
                  <MenuItem value="Mountain Time - Denver">Mountain Time - Denver</MenuItem>
                  <MenuItem value="Pacific Time - Los Angeles">Pacific Time - Los Angeles</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </Box>

          <Box className="save-button-container">
            <Button
              variant="contained"
              onClick={handleSaveChanges}
              className="save-button"
              disabled={
                !isLoading &&
                formData.email === userInfo.email &&
                formData.firstName === userInfo.name.split(' ')[0] &&
                formData.lastName === userInfo.name.split(' ')[1]
              }
              loading={isLoading}
            >
              Save Changes
            </Button>
          </Box>
        </Paper>

        {/* Password Section */}
        <Paper className="settings-section">
          <Typography variant="h6" className="section-title-2">
            Password
          </Typography>
          <Typography variant="body2" className="section-description-2">
            Receive an email to reset your password:
          </Typography>
          <Button
            variant="outlined"
            onClick={handleChangePassword}
            className="change-password-button"
            loading={forgotPasswordLoading}
          >
            Change Password
          </Button>
        </Paper>

        {/* Security Section */}
        <Paper className="settings-section">
          <Box className="security-header">
            <Typography variant="h6" className="section-title-2">
              Security
            </Typography>
            <Typography variant="body2" className="section-description-2">
              Ensure your account cannot be accessed by anyone but you.{' '}
              <Button variant="text" size="small" className="learn-more-link">
                Learn more here.
              </Button>
            </Typography>
          </Box>

          <Box className="security-options">
            <Box className="security-option">
              <Box className="option-content">
                <Switch
                  checked={securitySettings.emailVerification}
                  onChange={(e) => handleSecurityChange('emailVerification', e.target.checked)}
                  className="security-switch"
                />
                <Typography variant="body1" className="option-title">
                  Email Verification
                </Typography>
                <Typography variant="body2" className="option-description">
                  Receive verification codes via email
                </Typography>
              </Box>
            </Box>

            <Box className="security-option">
              <Box className="option-content">
                <Switch
                  checked={securitySettings.authenticationApp}
                  onChange={(e) => handleSecurityChange('authenticationApp', e.target.checked)}
                  className="security-switch"
                />
                <Typography variant="body1" className="option-title">
                  Authentication App
                </Typography>
                <Typography variant="body2" className="option-description">
                  Receive verification codes via a 3rd-party authentication app
                </Typography>
              </Box>
            </Box>

            <Box className="security-option">
              <Box className="option-content">
                <Switch
                  checked={securitySettings.newLoginVerification}
                  onChange={(e) => handleSecurityChange('newLoginVerification', e.target.checked)}
                  className="security-switch"
                />
                <Typography variant="body1" className="option-title">
                  New Login Verification
                </Typography>
                <Typography variant="body2" className="option-description">
                  Receive verification codes via email when your account is accessed by a new device
                </Typography>
                <Box className="option-right">
                  <img src={ImportantIcon} alt="" />
                </Box>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Box>
      {/* Change Password Modal */}
      <ChangePasswordModal
        open={showPasswordModal}
        onClose={handlePasswordModalClose}
        onSubmit={handlePasswordSubmit}
      />
    </Box>
  );
};

export default AccountSettings;
