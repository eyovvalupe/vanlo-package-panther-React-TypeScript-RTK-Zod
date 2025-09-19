import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  IconButton,
  Box,
  Typography,
  Alert
} from '@mui/material';
import { Close } from '@mui/icons-material';
import './ChangePasswordModal.scss';

interface ChangePasswordModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (currentPassword: string) => void;
}

const ChangePasswordModal = ({ open, onClose, onSubmit }: ChangePasswordModalProps) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!currentPassword.trim()) {
      setError('Please enter your current password');
      return;
    }
    
    onSubmit(currentPassword);
    setCurrentPassword('');
    setError('');
  };

  const handleClose = () => {
    setCurrentPassword('');
    setError('');
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose}
      className="change-password-modal"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle className="modal-header">
        <Typography variant="h6" className="modal-title">
          Update Email
        </Typography>
        <IconButton onClick={handleClose} className="close-button">
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent className="modal-content">
        <Box className="input-section">
          <Box className="input-label">
            <Typography variant="body2" className="label-text">
              To save this change, enter your password
            </Typography>
          </Box>
          
          <Box className="input-label-2">
            <Typography variant="body2" className="label-text-2">
              Current Password
            </Typography>
          </Box>

          <TextField
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            fullWidth
            variant="outlined"
            className="password-input"
            error={!!error}
          />
          
          {error && (
            <Alert severity="error" className="error-alert">
              {error}
            </Alert>
          )}
        </Box>
      </DialogContent>

      <DialogActions className="modal-actions">
        <Button 
          onClick={handleClose}
          variant="text"
          className="cancel-button"
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSubmit}
          variant="contained"
          className="submit-button"
        >
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ChangePasswordModal;