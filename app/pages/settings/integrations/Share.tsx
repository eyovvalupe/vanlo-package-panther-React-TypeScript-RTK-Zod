import { useState } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import { Dialog } from '@mui/material';
import { useUpdateShopListMutation } from 'api/connectionApi';
import SuccessIcon from 'assets/icons/SuccessIcon.svg';
import CrossIcon from 'assets/icons/CrossIcon.svg';
import Button from 'components/Button';
import Checkbox from 'components/Checkbox';
import './Share.scss';
import { Input } from 'components';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

const ShareModal = ({ open, onClose }: ShareModalProps) => {
  const [updateShopList, { isLoading }] = useUpdateShopListMutation();
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([]);
  const [otherText, setOtherText] = useState('');

  const shopList = useSelector((state: RootState) => state.connection.shopList);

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
      name: 'Other',
    },
  ];

  // Filter integrations to only show those NOT in user's shop_list
  const integrations = allIntegrations.filter((integration) => {
    // Always show "Other" option
    if (integration.id === 'other') return true;

    // If no shop_list, show all integrations
    if (!shopList || shopList.length === 0) return true;

    // Only show integrations that are NOT in the user's shop_list
    return !shopList.some((shop) => (shop as string).toLowerCase() === integration.id.toLowerCase());
  });

  const handleIntegrationChange = (integration: string, checked: boolean) => {
    if (checked) {
      setSelectedIntegrations((prev) => [...prev, integration]);
    } else {
      setSelectedIntegrations((prev) => prev.filter((item) => item !== integration));
      if (integration === 'other') {
        setOtherText('');
      }
    }
  };

  const handleSubmit = () => {
    if (selectedIntegrations.includes('other')) {
      setSelectedIntegrations((prev) => {
        const filtered = prev.filter((item) => item !== 'other');
        filtered.push(otherText);
        return filtered;
      });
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
    const data = shopList?.concat(selectedIntegrations) || selectedIntegrations;
    await updateShopList({ shop_list: data })
      .unwrap()
      .then((res) => {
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
    <Dialog open={open} onClose={handleCancel} className="share-modal" maxWidth="sm" fullWidth>
      <div className="modal-header">
        <div className="modal-title">Share You're Thoughts</div>
        <div onClick={handleCancel} className="close-button">
          <img src={CrossIcon} alt="" />
        </div>
      </div>

      <div className="modal-content">
        {step === 'form' ? (
          <>
            <div className="modal-description">Which integration would you most like to see Pirate Ship add next?</div>

            <div className="integration-list">
              {integrations.map((integration) => (
                <div key={integration.id}>
                  <div
                    className={integration.id === 'other' && isOtherSelected ? 'other-input-section' : 'input-section'}
                  >
                    <Checkbox
                      checked={selectedIntegrations.includes(integration.id)}
                      onChange={(e) => handleIntegrationChange(integration.id, e.target.checked)}
                      className="custom-checkbox"
                      label={integration.name}
                    />
                    {integration.id === 'other' && isOtherSelected && (
                      <>
                        <div className="input-label">
                          Enter text <span>*</span>
                        </div>
                        <Input
                          value={otherText}
                          onInput={(e) => setOtherText((e.target as HTMLInputElement).value)}
                          className="other-input"
                        />
                        Please provide the name of the integration you're interested in
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="success-content">
            <div>
              <img src={SuccessIcon} alt="" />
            </div>
            <div className="success-message">If we move forward with this integration, we'll let you know!</div>
          </div>
        )}
      </div>

      <div className="modal-actions">
        {step === 'form' ? (
          <div className="button-container">
            <div onClick={handleCancel} className="cancel-button">
              Cancel
            </div>
            <Button onClick={handleSubmit} disabled={!canSubmit} className="submit-button">
              Submit
            </Button>
          </div>
        ) : (
          <Button onClick={handleDone} className="done-button" loading={isLoading}>
            Done
          </Button>
        )}
      </div>
    </Dialog>
  );
};

export default ShareModal;
