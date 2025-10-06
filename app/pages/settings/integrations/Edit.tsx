import { useEffect, useState, useRef } from 'react';
import { Grid } from '@mui/material';
import Avatar from 'components/Avatar';
import { useNavigate, useParams } from 'react-router';
import { useUpdateConnectionMutation } from 'api/connectionApi';
import { useGetConnectionListQuery } from 'api/connectionApi';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import { Form, FormItem, Input, Checkbox, Button } from 'components';
import type { UseFormReturn } from 'react-hook-form';
import Select from 'components/Selector';
import './Edit.scss';
import toast from 'react-hot-toast';
import type { UpdateConnection } from 'types/settings';

const EditIntegration = () => {
  const navigate = useNavigate();
  const [updateConnection, { isLoading }] = useUpdateConnectionMutation();
  const { refetch: getConnectionList } = useGetConnectionListQuery();
  const connectionList = useSelector((state: RootState) => state.connection.shopConnections);
  const { id } = useParams();
  const formRef = useRef<UseFormReturn | null>(null);
  const integration = connectionList.find((connection) => connection?.shop?.toLowerCase() === id?.toLowerCase());
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    getConnectionList();
  }, [getConnectionList]);

  useEffect(() => {
    formRef.current?.reset({
      shop: integration?.credentials?.shop,
      domain: integration?.credentials?.domain,
      clientId: integration?.credentials?.clientId,
      clientSecret: integration?.credentials?.clientSecret,
      apiPath: integration?.credentials?.apiPath,
      accessToken: integration?.credentials?.accessToken,
      key: integration?.credentials?.key,
      secret: integration?.credentials?.secret,
      statusToImport: integration?.options?.statusToImport || 'pending',
      enableTrackingEmails: false,
      dontImportFutureBatches: true,
      enableAutoRefresh: true,
      rubberStamp1: integration?.options?.rubberStamp1 || 'none',
      rubberStamp2: integration?.options?.rubberStamp2 || 'none',
      rubberStamp3: integration?.options?.rubberStamp3 || 'none',
    });
  }, [integration]);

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
          newErrors.apiPath = 'API Path is required';
        }
        if (!formData?.accessToken.trim()) {
          newErrors.accessToken = 'Access Token is required';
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
          newErrors.clientSecret = 'Secret is required';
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
    const formData = formRef.current?.getValues();

    if (!validateForm()) {
      return;
    }
    const credentials = Object.fromEntries(
      Object.entries({
        shop: formData?.shop,
        domain: formData?.domain,
        client_id: formData?.clientId,
        client_secret: formData?.clientSecret,
        api_path: formData?.apiPath,
        access_token: formData?.accessToken,
        key: formData?.key,
        secret: formData?.secret,
      }).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    );
    const options = Object.fromEntries(
      Object.entries({
        status_to_import: formData?.statusToImport,
        rubber_stamp_1: formData?.rubberStamp1,
        rubber_stamp_2: formData?.rubberStamp2,
        rubber_stamp_3: formData?.rubberStamp3,
      }).filter(([, value]) => value !== '' && value !== null && value !== undefined)
    );
    const data: UpdateConnection = {
      id: integration?.id,
      credentials,
      internal: {},
      options,
      shop: id!,
      shopConnection: {
        credentials,
        internal: {},
        options,
        shop: id || '',
      },
    };
    await updateConnection(data)
      .unwrap()
      .then((res) => {
        if (res.success) {
          toast.success(res.message);
          getConnectionList();
          setTimeout(() => {
            navigate('/settings/integrations');
          }, 500);
        }
      });
  };

  const rubberStampOptions = [
    {
      none: 'Not Mapped',
    },
    {
      orderId: 'Order ID',
    },
    {
      orderDate: 'Order Date',
    },
    {
      orderItemsDetail: 'Order Items (Detailed)',
    },
    {
      orderItemsSku: 'Order Items (SKU-only)',
    },
    {
      orderItems: 'Order Items',
    },
    {
      note: 'Note',
    },
    {
      fullName: 'Full Name',
    },
    {
      company: 'Company',
    },
    {
      phone: 'Phone',
    },
    {
      address1: 'Address 1',
    },
    {
      address2: 'Address 2',
    },
    {
      city: 'City',
    },
    {
      state: 'State',
    },
    {
      zipcode: 'Zipcode',
    },
    {
      country: 'Country',
    },
    {
      batchName: 'Batch Name',
    },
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
    <div className="edit-integration-page">
      <Form ref={formRef} onSubmit={handleSaveConnection} className="form-container">
        <div className="edit-header">
          <div className="header-left">
            <div className="page-title">Edit Connection</div>
          </div>
          <Avatar isOnline={false} username={'A'} />
        </div>
        <div className="edit-content">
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
                    name="statusToImport"
                    options={[
                      { value: 'receive', label: 'Payment Received' },
                      { value: 'pending', label: 'Payment Pending' },
                      { value: 'invoice', label: 'Invoice Sent' },
                      { value: 'ship', label: 'Shipped' },
                      { value: 'progress', label: 'In Progress' },
                    ]}
                  />
                </FormItem>
              </div>
            )}
          </div>

          <div className="form-group">
            <FormItem>
              <Checkbox
                className="custom-checkbox"
                label={`Enable Package Panther's Tracking Emails for ${(id ?? '').charAt(0).toUpperCase() + (id ?? '').slice(1)} shipments.`}
              />
            </FormItem>
          </div>

          <div className="form-group print-info-section">
            <div className="section-title">Print Extra Information on the Labels</div>
            <div className="section-description">Map Rubber Stamps (optional)</div>
            <div className="section-note">
              Print extra information on the label (max 25 characters per field for USPS / 35 characters for UPS. If
              your data is longer, it will go onto the next line, and truncate once there's no more room).{' '}
              <a href="#" className="learn-more-link">
                Learn more.
              </a>
            </div>
            <div className="section-note">Note: Rubber Stamps cannot be added to international labels.</div>

            {/* Rubber Stamps Grid */}
            <Grid container spacing={2} className="rubber-stamps-grid">
              <Grid className="stamp-container">
                <FormItem name="rubberStamp1" label="Rubber Stamp 1" className="field-label">
                  <Select
                    options={rubberStampOptions.map((option) => ({
                      value: Object.keys(option)[0],
                      label: Object.values(option)[0],
                    }))}
                    name="rubberStamp1"
                  />
                </FormItem>
              </Grid>

              <Grid className="stamp-container">
                <FormItem name="rubberStamp2" label="Rubber Stamp 2" className="field-label">
                  <Select
                    options={rubberStampOptions.map((option) => ({
                      value: Object.keys(option)[0],
                      label: Object.values(option)[0],
                    }))}
                    name="rubberStamp2"
                  />
                </FormItem>
              </Grid>

              <Grid className="stamp-container">
                <FormItem name="rubberStamp3" label="Rubber Stamp 3" className="field-label">
                  <Select
                    options={rubberStampOptions.map((option) => ({
                      value: Object.keys(option)[0],
                      label: Object.values(option)[0],
                    }))}
                    name="rubberStamp3"
                  />
                </FormItem>
              </Grid>
            </Grid>
          </div>
        </div>

        <div className="form-actions">
          <div onClick={handleCancel} className="cancel-button">
            Cancel
          </div>
          <Button type="submit" onClick={handleSaveConnection} className="save-button" loading={isLoading}>
            Save Connection
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default EditIntegration;
