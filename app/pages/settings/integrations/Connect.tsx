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
  MenuItem,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router';
import { useCreateConnectionMutation } from 'api/connectionApi';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import './Connect.scss';

const url = import.meta.env.VITE_BACKEND_HOST;
type UserWithConnections = {
  id: number;
};

const Connect = () => {
  const navigate = useNavigate();
  const [createConnection, { isLoading }] = useCreateConnectionMutation();
  const userInfo = useSelector((state: RootState) => state.auth.user) as UserWithConnections | null;
  const { id } = useParams();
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
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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
          newErrors.client_secret = 'Client Secret is required';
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
    if (id === 'shipstation' || id === 'bigcommerce' || id === 'walmart') {
      const credentials = Object.fromEntries(
        Object.entries({
          shop: formData.shop,
          domain: formData.domain,
          client_id: formData.client_id,
          client_secret: formData.client_secret,
          api_path: formData.api_path,
          access_token: formData.access_token,
          key: formData.key,
          secret: formData.secret,
        }).filter(([, value]) => value !== '' && value !== null && value !== undefined)
      );
      const data = {
        shop: id,
        credentials,
      };
      await createConnection({
        ...data,
        shop_connection: data,
      })
        .unwrap()
        .then((res) => {
          if (res.success) {
            toast.success(res.message);
            navigate('/settings/integrations');
          }
        });
      return;
    }
    const credentials = {
      shop: formData.shop,
      domain: formData.domain,
      client_id: formData.client_id,
      client_secret: formData.client_secret,
      api_path: formData.api_path,
      access_token: formData.access_token,
      key: formData.key,
      secret: formData.secret,
      user_id: userInfo!.id,
    };
    const qParams = Object.entries(credentials)
      .filter(([, value]) => value !== '' && value !== null && value !== undefined) // 🔥 filter empties
      .reduce((prev, [key, value]) => `${prev}${key}=${value}&`, '');

    const options = {
      statu_to_import: formData.status_to_import,
    };

    const optionsParams = Object.entries(options)
      .filter(([, value]) => value !== '' && value !== null && value !== undefined) // 🔥 filter empties
      .reduce((prev, [key, value]) => `${prev}options[${key}]=${value}&`, '');

    window.location.href = `${url}/auth/${id}?${qParams}${optionsParams}`;
  };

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
        const safeId = id ?? 'Integration';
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
                  error={!!errors.client_id}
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
                  error={!!errors.client_secret}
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
                    Enable Package Panther's Tracking Emails for{' '}
                    {id === 'cratejoy'
                      ? "Cratejoy's"
                      : id === 'discogs'
                        ? 'Discogs'
                        : id
                          ? id.charAt(0).toUpperCase() + id.slice(1)
                          : 'Integration'}{' '}
                    shipments.&nbsp;
                    <Typography variant="caption" className="checkbox-note">
                      {id === 'cratejoy'
                        ? "Note: Cratejoy will automatically send its own tracking emails unless you turn them off in Cratejoy's Settings > Notifications > Shipment Notice"
                        : id === 'subtly'
                          ? 'Recommended. If disabled, Subtly will send a message including tracking information.'
                          : 'Recommended. If disabled, Discogs will send a message including tracking information.'}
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
                    onChange={(e) =>
                      handleInputChange(
                        id === 'cratejoy' ? 'dontImportFutureBatches' : 'enableAutoRefresh',
                        e.target.checked
                      )
                    }
                    className="custom-checkbox"
                  />
                }
                label={
                  <Box>
                    <Typography variant="body2" className="checkbox-label">
                      {id === 'cratejoy' ? "Don't Import Future Batches." : 'Enable Automatic Refresh'}
                    </Typography>
                    <Typography variant="caption" className="checkbox-note">
                      {id === 'cratejoy'
                        ? "Note: Cratejoy will automatically send its own tracking emails unless you turn them off in Cratejoy's Settings > Notifications > Shipment Notice"
                        : 'If disabled, you will always need to manually click Refresh Data to display new orders'}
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

export default Connect;
