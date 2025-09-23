import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  IconButton,
  TextField,
  Box,
  Checkbox,
  FormControlLabel
} from '@mui/material';
import { Close } from '@mui/icons-material';
import SuccessIcon from 'assets/icons/SuccessIcon.svg'
import './Share.scss';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

const ShareModal = ({ open, onClose }: ShareModalProps) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([]);
  const [otherText, setOtherText] = useState('');

  const integrations = [
    'Square',
    'Amazon',
    'Meta (Facebook Marketplace / Instagram Shopping)',
    'Walmart Marketplace',
    'Depop',
    'Mercari',
    'Other'
  ];

  const handleIntegrationChange = (integration: string, checked: boolean) => {
    if (checked) {
      setSelectedIntegrations(prev => [...prev, integration]);
    } else {
      setSelectedIntegrations(prev => prev.filter(item => item !== integration));
      if (integration === 'Other') {
        setOtherText('');
      }
    }
  };

  const handleSubmit = () => {
    console.log('Selected integrations:', selectedIntegrations);
    if (selectedIntegrations.includes('Other')) {
      console.log('Other text:', otherText);
    }
    setStep('success');
  };

  const handleCancel = () => {
    setStep('form');
    setSelectedIntegrations([]);
    setOtherText('');
    onClose();
  };

  const handleDone = () => {
    setSelectedIntegrations([]);
    setOtherText('');
    onClose();
    setTimeout(() => {
      setStep('form');
    }, 500);
  };

  const isOtherSelected = selectedIntegrations.includes('Other');
  const canSubmit = selectedIntegrations.length > 0 && (!isOtherSelected || otherText.trim());

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      className="share-modal"
      maxWidth="sm"
      fullWidth
    >
      <DialogTitle className="modal-header">
        <Typography variant="h6" className="modal-title">
          Share You're Thoughts
        </Typography>
        <IconButton onClick={handleCancel} className="close-button">
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent className="modal-content">
        {step === 'form' ? (
          <>
            <Typography variant="body1" className="modal-description">
              Which integration would you most like to see Pirate Ship add next?
            </Typography>

            <Box className="integration-list">
              {integrations.map((integration) => (
                <Box key={integration}>
                  <Box className={integration === 'Other' && isOtherSelected ? 'other-input-section' : ''}>
                    <FormControlLabel
                      control={
                        <Checkbox
                         checked={selectedIntegrations.includes(integration)}
                         onChange={(e) => handleIntegrationChange(integration, e.target.checked)}
                          className="custom-checkbox"
                        />
                      }
                      label={integration}
                      className={integration === 'Other' && isOtherSelected ? '' : 'integration-option'}
                    />
                    {integration === 'Other' && isOtherSelected && (
                      <>
                        <Typography variant="body2" className="input-label">
                          Enter text <span>*</span>
                        </Typography>
                        <TextField
                          fullWidth
                          multiline
                          rows={1}
                          value={otherText}
                          onChange={(e) => setOtherText(e.target.value)}
                          className="other-input"
                        />Please provide the name of the integration you're interested in</>
                    )}
                  </Box>
                </Box>
              ))}
            </Box>
          </>
        ) : (
          <Box className="success-content">
            <Box>
              <img src={SuccessIcon} alt="" />
            </Box>
            <Typography variant="body1" className="success-message">
              If we move forward with this integration, we'll let you know!
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions className="modal-actions">
        {step === 'form' ? (
          <>
            <Button
              variant="text"
              onClick={handleCancel}
              className="cancel-button"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={!canSubmit}
              className="submit-button"
            >
              Submit
            </Button>
          </>
        ) : (
          <Button
            variant="contained"
            onClick={handleDone}
            className="done-button"
          >
            Done
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ShareModal;