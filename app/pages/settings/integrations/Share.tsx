import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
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
import { useUpdateShopListMutation } from 'api/authApi';
import SuccessIcon from 'assets/icons/SuccessIcon.svg'
import './Share.scss';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

const ShareModal = ({ open, onClose }: ShareModalProps) => {
  const [updateShopList, { isLoading }] = useUpdateShopListMutation();
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([]);
  const [otherText, setOtherText] = useState('');

  const user = useSelector((state: RootState) => state.auth.user) as {
    shop_list?: Array<any>;
  } | null;

  const allIntegrations = [
    {
      id: 'shopify',
      name: 'Shopify',
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
    },
    {
      id: 'magento',
      name: 'Magento',
    },
    {
      id: 'bigcommerce',
      name: 'BigCommerce',
    },
    {
      id: 'squarespace',
      name: 'Squarespace',
    },
    {
      id: 'prestashop',
      name: 'PrestaShop',
    },
    {
      id: 'shipstation',
      name: 'ShipStation',
    },
    {
      id: 'opencart',
      name: 'OpenCart',
    },
    {
      id: 'wix',
      name: 'Wix',
    },
    {
      id: 'weebly',
      name: 'Weebly',
    },
    {
      id: 'volusion',
      name: 'Volusion',
    },
    {
      id: 'walmart',
      name: 'Walmart',
    },
    {
      id: 'other',
      name: 'Other'
    }
  ];

  // Filter integrations to only show those NOT in user's shop_list
  const integrations = allIntegrations.filter(integration => {
    // Always show "Other" option
    if (integration.id === 'other') return true;

    // If no shop_list, show all integrations
    if (!user?.shop_list || user.shop_list.length === 0) return true;

    // Only show integrations that are NOT in the user's shop_list
    return !user.shop_list.some((shop: any) =>
      shop?.toLowerCase() === integration.id.toLowerCase()
    );
  });

  const handleIntegrationChange = (integration: string, checked: boolean) => {
    if (checked) {
      setSelectedIntegrations(prev => [...prev, integration]);
    } else {
      setSelectedIntegrations(prev => prev.filter(item => item !== integration));
      if (integration === 'other') {
        setOtherText('');
      }
    }
  };

  const handleSubmit = () => {
    if (selectedIntegrations.includes('other')) {
      setSelectedIntegrations(prev => {
        const filtered = prev.filter(item => item !== 'other');
        filtered.push(otherText);
        return filtered;
      })
    }
    setStep('success');
  };

  const handleCancel = () => {
    setStep('form');
    setSelectedIntegrations([]);
    setOtherText('');
    onClose();
  };

  const handleDone = async () => {
    const data = user?.shop_list?.concat(selectedIntegrations) || selectedIntegrations;
    await updateShopList({ shop_list: data }).unwrap()
      .then(res => {
        if (res.success) {
          setSelectedIntegrations([]);
          setOtherText('');
          onClose();
          setTimeout(() => {
            setStep('form');
          }, 500);
        }
      });
  };

  const isOtherSelected = selectedIntegrations.includes('other');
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
        <Typography className="modal-title">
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
                <Box key={integration.id}>
                  <Box className={integration.id === 'other' && isOtherSelected ? 'other-input-section' : ''}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={selectedIntegrations.includes(integration.id)}
                          onChange={(e) => handleIntegrationChange(integration.id, e.target.checked)}
                          className="custom-checkbox"
                        />
                      }
                      label={integration.name}
                      className={integration.id === 'other' && isOtherSelected ? '' : 'integration-option'}
                    />
                    {integration.id === 'other' && isOtherSelected && (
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
            loading={isLoading}
          >
            Done
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ShareModal;
