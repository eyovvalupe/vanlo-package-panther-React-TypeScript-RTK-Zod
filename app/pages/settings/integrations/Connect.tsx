import { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useCreateConnectionMutation } from 'api/connectionApi';
import { useGetConnectionListQuery } from 'api/connectionApi';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import Button from 'components/Button';
import { Form, FormItem, Input, Checkbox } from 'components';
import type { UseFormReturn } from 'react-hook-form';
import Select from 'components/Selector';
import './Connect.scss';

const url = import.meta.env.VITE_BACKEND_HOST;
type UserWithConnections = {
  id: number;
};

const Connect = () => {
  const navigate = useNavigate();
  const [createConnection, { isLoading }] = useCreateConnectionMutation();
  const { refetch: getConnectionList } = useGetConnectionListQuery();
  const userInfo = useSelector((state: RootState) => state.auth.user) as UserWithConnections | null;
  const { id } = useParams();
  const formRef = useRef<UseFormReturn | null>(null);
  const defaultValue = {
    shop: '',
    domain: '',
    clientId: '',
    clientSecret: '',
    apiPath: '',
    accessToken: '',
    key: '',
    secret: '',
    statusToImport: 'pending',
    enableTrackingEmails: false,
  };

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const formData = formRef.current?.getValues();

    switch (id) {
      case 'shopify':
        if (!formData?.shop.trim()) {
          newErrors.shop = 'Shop is required';
        }
        break;
      case 'woocommerce':
        if (!formData?.domain.trim()) {
          newErrors.domain = 'Domain is required';
        }
        break;
      case 'bigcommerce':
        if (!formData?.apiPath.trim()) {
          newErrors.api_path = 'API Path is required';
        }
        if (!formData?.accessToken.trim()) {
          newErrors.access_token = 'Access Token is required';
        }
        break;
      case 'shipstation':
        if (!formData?.key.trim()) {
          newErrors.key = 'Key is required';
        }
        if (!formData?.secret.trim()) {
          newErrors.secret = 'Secret is required';
        }
        break;
      case 'walmart':
        if (!formData?.clientId.trim()) {
          newErrors.clientId = 'Client ID is required';
        }
        if (!formData?.clientSecret.trim()) {
          newErrors.clientSecret = 'Client Secret is required';
        }
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCancel = () => {
    navigate('/settings/integrations');
  };

  const handleSaveConnection = async () => {
    const formRefData = formRef.current?.getValues();
    if (!validateForm()) return;

    if (id === 'shipstation' || id === 'bigcommerce' || id === 'walmart') {
      if (!formRefData) {
        toast.error('Form data is missing.');
        return;
      }
      const credentials = Object.fromEntries(
        Object.entries({
          shop: formRefData.shop,
          domain: formRefData.domain,
          client_id: formRefData.clientId,
          client_secret: formRefData.clientSecret,
          api_path: formRefData.apiPath,
          access_token: formRefData.accessToken,
          key: formRefData.key,
          secret: formRefData.secret,
        }).filter(([, value]) => value !== '' && value !== null && value !== undefined)
      );
      const data = {
        shop: id,
        credentials,
        options: {
          statusToImport: formRefData.statusToImport,
        },
      };
      await createConnection(data)
        .unwrap()
        .then((res) => {
          if (res.success) {
            toast.success(res.message);
            getConnectionList();
            navigate('/settings/integrations');
          }
        });
      return;
    }
    if (!formRefData) {
      toast.error('Form data is missing.');
      return;
    }
    const credentials = {
      shop: formRefData.shop,
      domain: formRefData.domain,
      client_id: formRefData.clientId,
      client_secret: formRefData.clientSecret,
      api_path: formRefData.apiPath,
      access_token: formRefData.accessToken,
      key: formRefData.key,
      secret: formRefData.secret,
      user_id: userInfo!.id,
    };

    const qParams = Object.entries(credentials)
      .filter(([, value]) => value !== '' && value !== null && value !== undefined) // 🔥 filter empties
      .reduce((prev, [key, value]) => `${prev}${key}=${value}&`, '');

    const options = {
      statu_to_import: formRefData.statusToImport,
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
    <div className="connect-page">
      <Form ref={formRef} onSubmit={handleSaveConnection} defaultValues={defaultValue} className="form-container">
        <div className="page-header">
          <div className="page-title">{config.title}</div>
        </div>
        <div className="page-content">
          <div className="page-description">
            {config.description.includes('Learn more') ? (
              <>
                {config.description.split('Learn more')[0]}
                <span className="learn-more-link">Learn more here!</span>
              </>
            ) : (
              config.description
            )}
          </div>
          <div className="form-content">
            {id !== undefined && ['shopify'].includes(id) && (
              <div className="form-group">
                <FormItem name="shop" label="Shop" required className="field-label" error={errors.shop}>
                  <Input className="form-input" onInput={() => setErrors((prev) => ({ ...prev, shop: '' }))} />
                </FormItem>
              </div>
            )}

            {id !== undefined && ['woocommerce'].includes(id) && (
              <div className="form-group">
                <FormItem name="domain" label="Domain" required className="field-label" error={errors.domain}>
                  <Input className="form-input" onInput={() => setErrors((prev) => ({ ...prev, domain: '' }))} />
                </FormItem>
              </div>
            )}

            {id !== undefined && ['bigcommerce'].includes(id) && (
              <div className="form-group">
                <FormItem name="apiPath" label="API Path" required className="field-label" error={errors.apiPath}>
                  <Input className="form-input" onInput={() => setErrors((prev) => ({ ...prev, apiPath: '' }))} />
                </FormItem>
                <FormItem
                  name="accessToken"
                  label="Access Token"
                  required
                  className="field-label"
                  error={errors.accessToken}
                >
                  <Input className="form-input" onInput={() => setErrors((prev) => ({ ...prev, accessToken: '' }))} />
                </FormItem>
              </div>
            )}

            {id !== undefined && ['shipstation'].includes(id) && (
              <div className="form-group">
                <FormItem name="key" label="Key" required className="field-label" error={errors.key}>
                  <Input className="form-input" onInput={() => setErrors((prev) => ({ ...prev, key: '' }))} />
                </FormItem>
                <FormItem name="secret" label="Secret" required className="field-label" error={errors.secret}>
                  <Input className="form-input" onInput={() => setErrors((prev) => ({ ...prev, secret: '' }))} />
                </FormItem>
              </div>
            )}

            {id !== undefined && ['walmart'].includes(id) && (
              <div className="form-row">
                <div className="form-group half-width">
                  <FormItem name="clientId" label="Client ID" required className="field-label" error={errors.clientId}>
                    <Input className="form-input" onInput={() => setErrors((prev) => ({ ...prev, clientId: '' }))} />
                  </FormItem>
                </div>

                <div className="form-group half-width">
                  <FormItem
                    name="clientSecret"
                    label="Client Secret"
                    required
                    className="field-label"
                    error={errors.clientSecret}
                  >
                    <Input
                      className="form-input"
                      onInput={() => setErrors((prev) => ({ ...prev, clientSecret: '' }))}
                    />
                  </FormItem>
                </div>
              </div>
            )}

            {config.hasStatusSelect && (
              <div className="form-group">
                <FormItem name="statusToImport" label="Select statuses to import" className="field-label">
                  <Select
                    options={[
                      { value: 'receive', label: 'Payment Received' },
                      { value: 'pending', label: 'Payment Pending' },
                      { value: 'invoice', label: 'Invoice Sent' },
                      { value: 'ship', label: 'Shipped' },
                      { value: 'progress', label: 'In Progress' },
                    ]}
                    name="statusToImport"
                  />
                </FormItem>
              </div>
            )}

            <div className="checkbox-group">
              <FormItem>
                <Checkbox
                  className="custom-checkbox"
                  label={`Enable Package Panther's Tracking Emails for ${(id ?? '').charAt(0).toUpperCase() + (id ?? '').slice(1)} shipments.`}
                />
              </FormItem>
            </div>
          </div>
        </div>
        <div className="page-footer">
          <div onClick={handleCancel} className="cancel-button">
            Cancel
          </div>
          <Button type="submit" className="save-button" loading={isLoading}>
            Save Connection
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Connect;
