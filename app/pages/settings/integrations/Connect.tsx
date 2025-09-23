import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  FormControl,
  Select,
  MenuItem
} from '@mui/material';
import { useNavigate, useParams } from 'react-router';
import ShareModal from './Share';
import './Connect.scss';

const Connect = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showShareModal, setShowShareModal] = useState(false);
  const [formData, setFormData] = useState({
    sourceName: '',
    url: '',
    clientId: '',
    secretKey: '',
    apiKey: '',
    statusToImport: 'pending',
    enableTrackingEmails: false,
    dontImportFutureBatches: true,
    enableAutoRefresh: true
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCancel = () => {
    navigate('/settings/integrations');
  };

  const handleSaveConnection = () => {
    setShowShareModal(true);
    // console.log('Saving connection:', formData);
    // navigate('/settings/integrations');
  };

  const getIntegrationConfig = () => {
    switch (id) {
      case 'woocommerce':
        return {
          title: 'Connect New WooCommerce Shop',
          description: 'Learn more about Pirate Ship\'s WooCommerce integration and the minimum setup requirements.',
          fields: ['url'],
          hasStatusSelect: false
        };
      case 'subtly':
        return {
          title: 'Connect New Subtly Account',
          description: 'To integrate with Subtly, go to the Subtly App Store, copy your API key, and enter it below. Learn more here!',
          fields: ['sourceName', 'apiKey'],
          hasStatusSelect: false
        };
      case 'squarespace':
        return {
          title: 'Connect New Squarespace Account',
          description: 'To integrate with Squarespace, login to your Squarespace Dashboard, click Settings > Advanced > Developer API Keys, and then click Generate Key. Give your key a nickname, and under Permissions select Orders > Read & Write. Copy/paste the API key they give you below. Note: You will need the Advanced Commerce plan to be able to access the API Settings area in Squarespace.',
          fields: ['sourceName', 'apiKey'],
          hasStatusSelect: true
        };
      case 'discogs':
        return {
          title: 'Connect New Discogs Account',
          description: 'To integrate with Discogs, go to your Discogs API settings, and generate a new token. Enter the token that they give you below.',
          fields: ['sourceName', 'apiKey'],
          hasStatusSelect: true
        };
      case 'cratejoy':
        return {
          title: 'Connect New Cratejoy Account',
          description: 'To integrate with Cratejoy, go to your Cratejoy dashboard\'s Settings / API page, and generate a new key. Enter the Client ID and Client Secret Key that they give you below. Learn more here!',
          fields: ['sourceName', 'clientId', 'secretKey'],
          hasStatusSelect: false
        };
      default:
        const safeId = id ?? 'Integration';
        return {
          title: `Connect New ${safeId.charAt(0).toUpperCase() + safeId.slice(1)} Account`,
          description: 'Configure your integration settings below.',
          fields: ['sourceName'],
          hasStatusSelect: false
        };
    }
  };

  const config = getIntegrationConfig();

  return (
    <Box className="connect-page">
      <Box className="page-header">
        <Typography variant="h4" className="page-title">
          {config.title}
        </Typography>
      </Box>
      <Box className="page-content">
        <Typography variant="body1" className="page-description">
          {config.description.includes('Learn more') ? (
            <>
              {config.description.split('Learn more')[0]}
              <Link href="#" className="learn-more-link">
                Learn more here!
              </Link>
            </>
          ) : (
            config.description
          )}
        </Typography>
        <Box className="form-content">
          {config.fields.includes('sourceName') && (
            <Box className="form-group">
              <Typography variant="body1" className="field-label required">
                Source Name
              </Typography>
              <TextField
                fullWidth
                value={formData.sourceName}
                onChange={(e) => handleInputChange('sourceName', e.target.value)}
                placeholder={id === 'subtly' ? 'Subtly' : id === 'squarespace' ? 'Squarespace' : id === 'discogs' ? 'Discogs' : 'Enter source name'}
                className="form-input"
              />
            </Box>
          )}

          {config.fields.includes('url') && (
            <Box className="form-group">
              <Typography variant="body1" className="field-label required">
                Enter the absolute URL to your WooCommerce Shop
              </Typography>
              <TextField
                fullWidth
                value={formData.url}
                onChange={(e) => handleInputChange('url', e.target.value)}
                placeholder="https://example.com"
                className="form-input"
              />
            </Box>
          )}

          {config.fields.includes('apiKey') && (
            <Box className="form-group">
              <Typography variant="body1" className="field-label required">
                API Key
              </Typography>
              <TextField
                fullWidth
                value={formData.apiKey}
                onChange={(e) => handleInputChange('apiKey', e.target.value)}
                placeholder="Enter API key"
                className="form-input"
              />
            </Box>
          )}

          {config.fields.includes('clientId') && config.fields.includes('secretKey') && (
            <Box className="form-row">
              <Box className="form-group half-width">
                <Typography variant="body1" className="field-label required">
                  Client ID
                </Typography>
                <TextField
                  fullWidth
                  value={formData.clientId}
                  onChange={(e) => handleInputChange('clientId', e.target.value)}
                  placeholder="Enter client ID"
                  className="form-input"
                />
              </Box>

              <Box className="form-group half-width">
                <Typography variant="body1" className="field-label required">
                  Secret Key
                </Typography>
                <TextField
                  fullWidth
                  value={formData.secretKey}
                  onChange={(e) => handleInputChange('secretKey', e.target.value)}
                  placeholder="Enter secret key"
                  className="form-input"
                />
              </Box>
            </Box>
          )}

          {config.hasStatusSelect && (
            <Box className="form-group">
              <Typography variant="body1" className="field-label">
                Select statuses to import
              </Typography>
              <FormControl fullWidth className="form-input">
                <Select
                  value={formData.statusToImport}
                  onChange={(e) => handleInputChange('statusToImport', e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="receive">Payment Received</MenuItem>
                  <MenuItem value="pending">Payment Pending</MenuItem>
                  <MenuItem value="invoice">Invoice Sent</MenuItem>
                  <MenuItem value="ship">Shipped</MenuItem>
                  <MenuItem value="process">In Progress</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}

          <Box className="checkbox-group">
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.enableTrackingEmails}
                  onChange={(e) => handleInputChange('enableTrackingEmails', e.target.checked)}
                  className="custom-checkbox"
                />
              }
              label={
                <Box>
                  <Typography variant="body2" className="checkbox-label">
                    Enable Package Panther's Tracking Emails for {id === 'cratejoy' ? 'Cratejoy\'s' : id === 'discogs' ? 'Discogs' : (id ? id.charAt(0).toUpperCase() + id.slice(1) : 'Integration')} shipments.&nbsp;
                    <Typography variant="caption" className="checkbox-note">
                      {id === 'cratejoy' ?
                        'Note: Cratejoy will automatically send its own tracking emails unless you turn them off in Cratejoy\'s Settings > Notifications > Shipment Notice' :
                        id === 'subtly' ?
                          'Recommended. If disabled, Subtly will send a message including tracking information.' :
                          'Recommended. If disabled, Discogs will send a message including tracking information.'
                      }
                    </Typography>
                  </Typography>
                </Box>
              }
            />

            {(id === 'cratejoy' || id === 'subtly' || id === 'squarespace' || id === 'discogs') && (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={id === 'cratejoy' ? formData.dontImportFutureBatches : formData.enableAutoRefresh}
                    onChange={(e) => handleInputChange(id === 'cratejoy' ? 'dontImportFutureBatches' : 'enableAutoRefresh', e.target.checked)}
                    className="custom-checkbox"
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2" className="checkbox-label">
                      {id === 'cratejoy' ? 'Don\'t Import Future Batches.' : 'Enable Automatic Refresh'}
                    </Typography>
                    <Typography variant="caption" className="checkbox-note">
                      {id === 'cratejoy' ?
                        'Note: Cratejoy will automatically send its own tracking emails unless you turn them off in Cratejoy\'s Settings > Notifications > Shipment Notice' :
                        'If disabled, you will always need to manually click Refresh Data to display new orders'
                      }
                    </Typography>
                  </Box>
                }
              />
            )}

            {id === 'cratejoy' && (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.enableAutoRefresh}
                    onChange={(e) => handleInputChange('enableAutoRefresh', e.target.checked)}
                    className="custom-checkbox"
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2" className="checkbox-label">
                      Enable Automatic Refresh
                    </Typography>
                    <Typography variant="caption" className="checkbox-note">
                      If disabled, you will always need to manually click Refresh Data to display new orders
                    </Typography>
                  </Box>
                }
              />
            )}
          </Box>
        </Box>
      </Box>
      <Box className="page-footer">
        <Button
          variant="text"
          onClick={handleCancel}
          className="cancel-button"
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSaveConnection}
          className="save-button"
        >
          Save Connection
        </Button>
      </Box>
      <ShareModal open={showShareModal} onClose={() => setShowShareModal(false)} />
    </Box>
  );
};

export default Connect;

