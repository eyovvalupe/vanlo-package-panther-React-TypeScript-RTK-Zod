import { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Link
} from '@mui/material';
import { useNavigate } from 'react-router';
import './Connect.scss';

const Connect = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    sourceName: '',
    clientId: '',
    secretKey: '',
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
    console.log('Saving connection:', formData);
    // Handle save logic here
    navigate('/settings/integrations');
  };

  return (
    <Box className="connect-page">
      <Box className="page-header">
        <Typography variant="h4" className="page-title">
          Connect New Cratejoy Account
        </Typography>
      </Box>

      <Box className="page-content">
        <Typography variant="body1" className="page-description">
          To integrate with Cratejoy, go to your Cratejoy dashboard's Settings / API page, and generate a new key. Enter the Client ID and Client Secret Key that they give you below.{' '}
          <Link href="#" className="learn-more-link">
            Learn more here!
          </Link>
        </Typography>

        <Box className="form-content">
          <Box className="form-group">
            <Typography variant="body1" className="field-label required">
              Source Name
            </Typography>
            <TextField
              fullWidth
              value={formData.sourceName}
              onChange={(e) => handleInputChange('sourceName', e.target.value)}
              placeholder="Enter source name"
              className="form-input"
            />
          </Box>

          {/* Client ID and Secret Key */}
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
                    Enable Package Panther's Tracking Emails for Cratejoy's shipments.&nbsp;
                    <Typography variant="caption" className="checkbox-note">
                      Note: Cratejoy will automatically send its own tracking emails unless you turn them off in Cratejoy's Settings &gt; Notifications &gt; Shipment Notice
                    </Typography>
                  </Typography>
                </Box>
              }
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.dontImportFutureBatches}
                  onChange={(e) => handleInputChange('dontImportFutureBatches', e.target.checked)}
                  className="custom-checkbox"
                />
              }
              label={
                <Box>
                  <Typography variant="body2" className="checkbox-label">
                    Don't Import Future Batches.
                    <Typography variant="caption" className="checkbox-note">
                      Note: Cratejoy will automatically send its own tracking emails unless you turn them off in Cratejoy's Settings &gt; Notifications &gt; Shipment Notice
                    </Typography>
                  </Typography>
                </Box>
              }
            />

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
                    <Typography variant="caption" className="checkbox-note">
                      If disabled, you will always need to manually click Refresh Data to display new orders
                    </Typography>
                  </Typography>
                </Box>
              }
            />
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
    </Box>
  );
};

export default Connect;

