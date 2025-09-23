import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Box,
  Typography,
  TextField,
  Button,
  FormControl,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel,
  Grid,
  Link,
} from '@mui/material';
import Avatar from 'components/Avatar';
import './Edit.scss';

const EditIntegration = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    sourceName: 'eBay',
    statusToImport: 'Payment Pending',
    enableAutoRefresh: true,
    rubberStamp1: 'Not Mapped',
    rubberStamp2: 'Not Mapped',
    rubberStamp3: 'Not Mapped'
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCancel = () => {
    navigate('/settings/integrations');
  };

  const handleSaveConnection = () => {
    console.log('Saving connection:', formData);
    navigate('/settings/integrations');
  };

  const statusOptions = [
    'Payment Pending',
    'Processing',
    'Shipped',
    'Delivered',
    'Cancelled'
  ];

  const rubberStampOptions = [
    'Not Mapped',
    'Order Number',
    'Customer Name',
    'Shipping Method',
    'Custom Text'
  ];

  return (
    <Box className="edit-integration-page">
      <Box className="edit-header">
        <Box className="header-left">
          <Typography variant="h4" className="page-title">
            Edit Connection
          </Typography>
        </Box>
        <Avatar isOnline={false} username={'A'} />
      </Box>

      <Box className="edit-content">
        <Box className="form-group">
          <Typography variant="body1" className="field-label required">
            Source Name
          </Typography>
          <TextField
            fullWidth
            value={formData.sourceName}
            onChange={(e) => handleInputChange('sourceName', e.target.value)}
            className="form-input"
          />
        </Box>

        <Box className="form-group">
          <Typography variant="body1" className="field-label">
            Select statuses to import
          </Typography>
          <FormControl fullWidth className="form-select">
            <Select
              value={formData.statusToImport}
              onChange={(e) => handleInputChange('statusToImport', e.target.value)}
              displayEmpty
            >
              {statusOptions.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box className="form-group">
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
                <Typography variant="body1" className="checkbox-label">
                  Enable Automatic Refresh&nbsp;
                  <Typography variant="body2" className="checkbox-description">
                    If disabled, you will always need to manually click Refresh Data to display new orders
                  </Typography>
                </Typography>
              </Box>
            }
            className="checkbox-control"
          />
        </Box>

        <Box className="form-group print-info-section">
          <Typography variant="h6" className="section-title">
            Print Extra Information on the Labels
          </Typography>
          <Typography variant="body2" className="section-description">
            Map Rubber Stamps (optional)
          </Typography>
          <Typography variant="body2" className="section-note">
            Print extra information on the label (max 25 characters per field for USPS / 35 characters for UPS. If your data is longer, it will go onto the next line, and truncate once there's no more room). <Link href="#" className="learn-more-link">Learn more.</Link>
          </Typography>
          <Typography variant="body2" className="section-note">
            Note: Rubber Stamps cannot be added to international labels.
          </Typography>

          {/* Rubber Stamps Grid */}
          <Grid container spacing={2} className="rubber-stamps-grid">
            <Grid item className="stamp-container">
              <Typography variant="body2" className="stamp-label">
                Rubber Stamp 1
              </Typography>
              <FormControl fullWidth className="stamp-select">
                <Select
                  value={formData.rubberStamp1}
                  onChange={(e) => handleInputChange('rubberStamp1', e.target.value)}
                  displayEmpty
                >
                  {rubberStampOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item className="stamp-container">
              <Typography variant="body2" className="stamp-label">
                Rubber Stamp 2
              </Typography>
              <FormControl fullWidth className="stamp-select">
                <Select
                  value={formData.rubberStamp2}
                  onChange={(e) => handleInputChange('rubberStamp2', e.target.value)}
                  displayEmpty
                >
                  {rubberStampOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item className="stamp-container">
              <Typography variant="body2" className="stamp-label">
                Rubber Stamp 3
              </Typography>
              <FormControl fullWidth className="stamp-select">
                <Select
                  value={formData.rubberStamp3}
                  onChange={(e) => handleInputChange('rubberStamp3', e.target.value)}
                  displayEmpty
                >
                  {rubberStampOptions.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>
      </Box>

      <Box className="form-actions">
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

export default EditIntegration;
