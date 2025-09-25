import { useEffect, useState } from 'react';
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
import { useNavigate, useParams } from 'react-router';
import { useUpdateConnectionMutation, type UpdateConnectionRequest } from 'api/connectionApi';
import { useGetConnectionListMutation } from 'api/connectionApi';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import './Edit.scss';
import toast from 'react-hot-toast';

const EditIntegration = () => {
  const navigate = useNavigate();
  const [updateConnection, { isLoading }] = useUpdateConnectionMutation();
  const [getConnectionList] = useGetConnectionListMutation();
  const connectionList = useSelector((state: RootState) => state.connection.connectionList);
  const { id } = useParams();
  const integration = connectionList.find((connection) => connection?.shop?.toLowerCase() === id?.toLowerCase());
  const [formData, setFormData] = useState({
    shop: '',
    domain: '',
    client_id: '',
    client_secret: '',
    api_path: '',
    access_token: '',
    key: '',
    secret: '',
    status_to_import: 'pending',
    enableTrackingEmails: false,
    dontImportFutureBatches: true,
    enableAutoRefresh: true,
    rubber_stamp1: 'Not Mapped',
    rubber_stamp2: 'Not Mapped',
    rubber_stamp3: 'Not Mapped',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    getConnectionList();
  }, [getConnectionList]);

  useEffect(() => {
    setFormData({
      shop: integration?.credentials?.shop,
      domain: integration?.credentials?.domain,
      client_id: integration?.credentials?.client_id,
      client_secret: integration?.credentials?.client_secret,
      api_path: integration?.credentials?.api_path,
      access_token: integration?.credentials?.access_token,
      key: integration?.credentials?.key,
      secret: integration?.credentials?.secret,
      status_to_import: 'pending',
      enableTrackingEmails: false,
      dontImportFutureBatches: true,
      enableAutoRefresh: true,
      rubber_stamp1: 'Not Mapped',
      rubber_stamp2: 'Not Mapped',
      rubber_stamp3: 'Not Mapped',
    });
  }, [integration]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    switch (id) {
      case 'shopify':
        if (!formData.shop.trim()) {
          newErrors.shop = 'Shop is required';
        }
        break;
      case 'woocommerce':
        if (!formData.domain.trim()) {
          newErrors.domain = 'Domain is required';
        }
        break;
      case 'bigcommerce':
        if (!formData.api_path.trim()) {
          newErrors.api_path = 'API Path is required';
        }
        if (!formData.access_token.trim()) {
          newErrors.access_token = 'Access Token is required';
        }
        break;
      case 'shipstation':
        if (!formData.key.trim()) {
          newErrors.key = 'Key is required';
        }
        if (!formData.secret.trim()) {
          newErrors.secret = 'Secret is required';
        }
        break;
      case 'walmart':
        if (!formData.client_id.trim()) {
          newErrors.client_id = 'Client ID is required';
        }
        if (!formData.client_secret.trim()) {
          newErrors.client_secret = 'Secret is required';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleCancel = () => {
    navigate('/settings/integrations');
  };

  const handleSaveConnection = async () => {
    if (!validateForm()) {
      return;
    }
    const {
      enableTrackingEmails,
      dontImportFutureBatches,
      enableAutoRefresh,
      rubber_stamp1,
      rubber_stamp2,
      rubber_stamp3,
      status_to_import,
      ...rest
    } = formData;
    const credentials = Object.fromEntries(
      Object.entries(rest).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    );
    const options = Object.fromEntries(
      Object.entries({ status_to_import, rubber_stamp1, rubber_stamp2, rubber_stamp3 }).filter(
        ([, value]) => value !== '' && value !== null && value !== undefined
      )
    );
    const data: UpdateConnectionRequest = {
      id: integration.id,
      credentials,
      internal: {},
      options,
      shop: id!,
      shop_connection: {
        credentials,
        internal: {},
        options,
        shop: id,
      },
    };
    console.log(enableTrackingEmails, dontImportFutureBatches, enableAutoRefresh);
    await updateConnection(data)
      .unwrap()
      .then((res) => {
        if (res.success) {
          toast.success(res.message);
          navigate('/settings/integrations');
        }
      });
  };

  const rubberStampOptions = [
    'Not Mapped',
    'Order ID',
    'Order Date',
    'Order Items (Detailed)',
    'Order Items (SKU-only)',
    'Order Items',
    'Note',
    'Full Name',
    'Company',
    'Phone',
    'Address 1',
    'Address 2',
    'City',
    'State',
    'Zipcode',
    'Country',
    'Batch Name',
  ];
  const getIntegrationConfig = () => {
    switch (id) {
      case 'woocommerce':
        return {
          title: 'Connect New WooCommerce Shop',
          description: "Learn more about Pirate Ship's WooCommerce integration and the minimum setup requirements.",
          fields: ['url'],
          hasStatusSelect: false,
        };
      case 'shopify':
        return {
          title: 'Connect New Shopify Account',
          description:
            'To integrate with Shopify, go to the Shopify App Store, copy your API key, and enter it below. Learn more here!',
          fields: ['Shop'],
          hasStatusSelect: true,
        };
      case 'squarespace':
        return {
          title: 'Connect New Squarespace Account',
          description:
            'To integrate with Squarespace, login to your Squarespace Dashboard, click Settings > Advanced > Developer API Keys, and then click Generate Key. Give your key a nickname, and under Permissions select Orders > Read & Write. Copy/paste the API key they give you below. Note: You will need the Advanced Commerce plan to be able to access the API Settings area in Squarespace.',
          fields: [],
          hasStatusSelect: true,
        };
      case 'wix':
        return {
          title: 'Connect New Wix Account',
          description:
            'To integrate with Wix, login to your Wix Dashboard, click Settings > Advanced > Developer API Keys, and then click Generate Key. Give your key a nickname, and under Permissions select Orders > Read & Write. Copy/paste the API key they give you below. Note: You will need the Advanced Commerce plan to be able to access the API Settings area in Wix.',
          fields: [],
          hasStatusSelect: true,
        };
      case 'ebay':
        return {
          title: 'Connect New eBay Account',
          description:
            'To integrate with eBay, login to your eBay Dashboard, click Settings > Advanced > Developer API Keys, and then click Generate Key. Give your key a nickname, and under Permissions select Orders > Read & Write. Copy/paste the API key they give you below. Note: You will need the Advanced Commerce plan to be able to access the API Settings area in eBay.',
          fields: [],
          hasStatusSelect: false,
        };
      case 'bigcommerce':
        return {
          title: 'Connect New BigCommerce Account',
          description:
            'To integrate with BigCommerce, go to your Discogs API settings, and generate a new token. Enter the token that they give you below.',
          fields: ['apiPath', 'accessToken'],
          hasStatusSelect: true,
        };
      case 'shipstation':
        return {
          title: 'Connect New ShipStation Account',
          description:
            "To integrate with ShipStation, go to your ShipStation dashboard's Settings / API page, and generate a new key. Enter the Client ID and Client Secret Key that they give you below. Learn more here!",
          fields: ['Key', 'Secret'],
          hasStatusSelect: true,
        };
      default: {
        const safeId: string = id ?? 'Integration';
        return {
          title: `Connect New ${safeId.charAt(0).toUpperCase() + safeId.slice(1)} Account`,
          description: 'Configure your integration settings below.',
          fields: ['sourceName'],
          hasStatusSelect: false,
        };
      }
    }
  };

  const config = getIntegrationConfig();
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
        <Box className="form-content">
          {id !== undefined && ['shopify'].includes(id) && (
            <Box className="form-group">
              <Typography variant="body1" className="field-label required">
                Shop
              </Typography>
              <TextField
                fullWidth
                value={formData.shop}
                onChange={(e) => handleInputChange('shop', e.target.value)}
                placeholder={'yourshop.myshopify.com'}
                className="form-input"
                error={!!errors.shop}
              />
            </Box>
          )}

          {id !== undefined && ['woocommerce'].includes(id) && (
            <Box className="form-group">
              <Typography variant="body1" className="field-label required">
                Domain
              </Typography>
              <TextField
                fullWidth
                value={formData.domain}
                onChange={(e) => handleInputChange('domain', e.target.value)}
                placeholder="yourdomain.com"
                className="form-input"
                error={!!errors.domain}
              />
            </Box>
          )}

          {id !== undefined && ['bigcommerce'].includes(id) && (
            <Box className="form-group">
              <Box className="semi-box">
                <Typography variant="body1" className="field-label required">
                  API Path
                </Typography>
                <TextField
                  fullWidth
                  value={formData.api_path}
                  onChange={(e) => handleInputChange('api_path', e.target.value)}
                  placeholder="https://api.bigcommerce.com/stores/xxxxxxx/v3"
                  className="form-input"
                  error={!!errors.api_path}
                />
              </Box>
              <Typography variant="body1" className="field-label required">
                Access Token
              </Typography>
              <TextField
                fullWidth
                value={formData.access_token}
                onChange={(e) => handleInputChange('access_token', e.target.value)}
                placeholder="Access Token"
                className="form-input"
                error={!!errors.access_token}
              />
            </Box>
          )}

          {id !== undefined && ['shipstation'].includes(id) && (
            <Box className="form-group">
              <Box className="semi-box">
                <Typography variant="body1" className="field-label required">
                  Key
                </Typography>
                <TextField
                  fullWidth
                  value={formData.key}
                  onChange={(e) => handleInputChange('key', e.target.value)}
                  placeholder="Key"
                  className="form-input"
                  error={!!errors.key}
                />
              </Box>
              <Typography variant="body1" className="field-label required">
                Secret
              </Typography>
              <TextField
                fullWidth
                value={formData.secret}
                onChange={(e) => handleInputChange('secret', e.target.value)}
                placeholder="Secret"
                className="form-input"
                error={!!errors.secret}
              />
            </Box>
          )}

          {id !== undefined && ['walmart'].includes(id) && (
            <Box className="form-row">
              <Box className="form-group half-width">
                <Typography variant="body1" className="field-label required">
                  Client ID
                </Typography>
                <TextField
                  fullWidth
                  value={formData.client_id}
                  onChange={(e) => handleInputChange('client_id', e.target.value)}
                  placeholder="Enter client ID"
                  className="form-input"
                />
              </Box>

              <Box className="form-group half-width">
                <Typography variant="body1" className="field-label required">
                  Client Secret
                </Typography>
                <TextField
                  fullWidth
                  value={formData.client_secret}
                  onChange={(e) => handleInputChange('client_secret', e.target.value)}
                  placeholder="Enter client secret"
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
                  value={formData.status_to_import}
                  onChange={(e) => handleInputChange('status_to_import', e.target.value)}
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
                <Typography className="checkbox-label">
                  Enable Automatic Refresh&nbsp;
                  <Typography component="span" className="checkbox-description">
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
            Print extra information on the label (max 25 characters per field for USPS / 35 characters for UPS. If your
            data is longer, it will go onto the next line, and truncate once there's no more room).{' '}
            <Link href="#" className="learn-more-link">
              Learn more.
            </Link>
          </Typography>
          <Typography variant="body2" className="section-note">
            Note: Rubber Stamps cannot be added to international labels.
          </Typography>

          {/* Rubber Stamps Grid */}
          <Grid container spacing={2} className="rubber-stamps-grid">
            <Grid className="stamp-container">
              <Typography variant="body2" className="stamp-label">
                Rubber Stamp 1
              </Typography>
              <FormControl fullWidth className="stamp-select">
                <Select
                  value={formData.rubber_stamp1}
                  onChange={(e) => handleInputChange('rubber_stamp1', e.target.value)}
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

            <Grid className="stamp-container">
              <Typography variant="body2" className="stamp-label">
                Rubber Stamp 2
              </Typography>
              <FormControl fullWidth className="stamp-select">
                <Select
                  value={formData.rubber_stamp2}
                  onChange={(e) => handleInputChange('rubber_stamp2', e.target.value)}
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

            <Grid className="stamp-container">
              <Typography variant="body2" className="stamp-label">
                Rubber Stamp 3
              </Typography>
              <FormControl fullWidth className="stamp-select">
                <Select
                  value={formData.rubber_stamp3}
                  onChange={(e) => handleInputChange('rubber_stamp3', e.target.value)}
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
        <Button variant="text" onClick={handleCancel} className="cancel-button">
          Cancel
        </Button>
        <Button variant="contained" onClick={handleSaveConnection} className="save-button" loading={isLoading}>
          Save Connection
        </Button>
      </Box>
    </Box>
  );
};

export default EditIntegration;
