import { useState, useRef, useEffect } from 'react';
import { Dialog } from '@mui/material';
import CrossIcon from 'assets/icons/CrossIcon.svg';
import './CheckPasswordModal.scss';
import Input from 'components/Input';
import Form from 'components/Form';
import FormItem from 'components/FormItem';
import Button from 'components/Button';
import type { UseFormReturn } from 'react-hook-form';

interface CheckPasswordModalProps {
  error: string;
  open: boolean;
  onClose: () => void;
  onSubmit: (currentPassword: string) => void;
  loading: boolean;
}

const CheckPasswordModal = ({ open, onClose, onSubmit, error, loading }: CheckPasswordModalProps) => {
  const formRef = useRef<UseFormReturn | null>(null);
  const [passwordError, setPasswordError] = useState(error);

  useEffect(() => {
    setPasswordError(error);
  }, [error]);

  const handleSubmit = () => {
    const data = formRef.current?.getValues();
    if (!data?.password) {
      setPasswordError('Please enter your current password');
      return;
    }

    if (data) {
      onSubmit(data.password);
    }
    formRef.current?.reset();
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} className="change-password-modal" maxWidth="sm" fullWidth>
      <div className="modal-header">
        <div className="modal-title">Update Email</div>
        <div onClick={handleClose} className="close-button">
          <img src={CrossIcon} alt="" />
        </div>
      </div>

      <Form ref={formRef} onSubmit={handleSubmit} defaultValues={{ password: '' }}>
        <div className="modal-content">
          <div className="input-section">
            <div className="input-label">
              <div className="label-text">To save this change, enter your password</div>
            </div>

            <div className="input-label-2">
              <div className="label-text-2">Current Password</div>
            </div>
            <FormItem name="password" error={passwordError}>
              <Input type="password" className="password-input" onInput={() => setPasswordError('')} />
            </FormItem>
          </div>
        </div>

        <div className="modal-actions">
          <div onClick={handleClose} className="cancel-button">
            Cancel
          </div>
          <Button type="submit" className="submit-button" loading={loading}>
            Update
          </Button>
        </div>
      </Form>
    </Dialog>
  );
};

export default CheckPasswordModal;
