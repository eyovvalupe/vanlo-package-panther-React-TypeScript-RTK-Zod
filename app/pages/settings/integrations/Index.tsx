import { useEffect, useState } from 'react';
import { Grid } from '@mui/material';
import { useNavigate } from 'react-router';
import { useGetConnectionListQuery } from 'api/connectionApi';
import { useGetShopListQuery } from 'api/connectionApi';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import Avatar from 'components/Avatar';
import Shopify from 'assets/logos/Shopify.svg';
import Woocommerce from 'assets/logos/Woocommerce.svg';
import Magento from 'assets/logos/Magento.svg';
import Bigcommerce from 'assets/logos/Bigcommerce.svg';
import Squarespace from 'assets/logos/Squarespace.svg';
import Prestashop from 'assets/logos/Prestashop.svg';
import Zencart from 'assets/logos/zencart.svg';
import Opencart from 'assets/logos/Opencart.svg';
import Wix from 'assets/logos/Wix.svg';
import Weebly from 'assets/logos/Weebly.svg';
import Volusion from 'assets/logos/Volusion.svg';
import Ecwid from 'assets/logos/Ecwid.svg';
import ShareModal from './Share';
import { useUpdateShopListMutation } from 'api/connectionApi';
import { useDeleteConnectionMutation } from 'api/connectionApi';
import ArrowBack from 'assets/icons/ArrowBack.svg';
import Button from 'components/Button';
import MoreIcon from 'assets/icons/MoreIcon.svg';
import Menu, { MenuItem } from 'components/Menu';
import ListItemText from 'components/ListItemText';
import './Integrations.scss';
import clsx from 'clsx';

const Integrations = () => {
  const navigate = useNavigate();
  const { refetch: getConnectionList } = useGetConnectionListQuery();
  const [deleteConnection, { isLoading }] = useDeleteConnectionMutation();
  const { refetch: getShopList } = useGetShopListQuery();
  const [loadingIntegration, setLoadingIntegration] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [updateShopList] = useUpdateShopListMutation();
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);
  const connectionList = useSelector((state: RootState) => state.connection.shopConnections);
  const shopList = useSelector((state: RootState) => state.connection.shopList);
  const [integrations, setIntegrations] = useState([
    {
      id: 'shopify',
      name: 'Shopify',
      logo: Shopify,
      disabled: false,
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      logo: Woocommerce,
      disabled: false,
    },
    {
      id: 'magento',
      name: 'Magento',
      logo: Magento,
      disabled: false,
    },
    {
      id: 'bigcommerce',
      name: 'BigCommerce',
      logo: Bigcommerce,
      disabled: false,
    },
    {
      id: 'squarespace',
      name: 'Squarespace',
      logo: Squarespace,
      disabled: false,
    },
    {
      id: 'prestashop',
      name: 'PrestaShop',
      logo: Prestashop,
      disabled: false,
    },
    {
      id: 'shipstation',
      name: 'ShipStation',
      logo: Zencart,
      disabled: false,
    },
    {
      id: 'opencart',
      name: 'OpenCart',
      logo: Opencart,
      disabled: false,
    },
    {
      id: 'wix',
      name: 'Wix',
      logo: Wix,
      disabled: false,
    },
    {
      id: 'weebly',
      name: 'Weebly',
      logo: Weebly,
      disabled: false,
    },
    {
      id: 'volusion',
      name: 'Volusion',
      logo: Volusion,
      disabled: false,
    },
    {
      id: 'walmart',
      name: 'Walmart',
      logo: Ecwid,
      disabled: false,
    },
  ]);

  const [showShareModal, setShowShareModal] = useState(false);

  useEffect(() => {
    getShopList();
    getConnectionList();
  }, [getShopList, getConnectionList]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, integrationId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedIntegration(integrationId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedIntegration(null);
  };

  const handleEdit = () => {
    const integration = integrations.find((int) => int.id === selectedIntegration);
    const isConnected = connectionList.some(
      (connection) => connection?.shop?.toLowerCase() === selectedIntegration?.toLowerCase()
    );

    if (!isConnected || integration?.disabled) return; // Prevent action if not connected or disabled

    navigate(`/settings/integrations/edit/${selectedIntegration}`);
    handleMenuClose();
  };

  const handleDisable = () => {
    setIntegrations((prev) =>
      prev.map((integration) =>
        integration.id === selectedIntegration ? { ...integration, disabled: !integration.disabled } : integration
      )
    );
    handleMenuClose();
  };

  const handleViewOrders = () => {
    navigate(`/settings/integrations/import/${selectedIntegration}`);
    handleMenuClose();
  };

  const handleDelete = () => {
    const integration = integrations.find((int) => int.id === selectedIntegration);
    if (integration?.disabled) return; // Prevent action if disabled

    const data = shopList.filter((shop) => shop?.toLowerCase() !== selectedIntegration?.toLowerCase());
    updateShopList({ shopList: data ?? [] }).unwrap();
    handleMenuClose();
  };

  const toggleConnection = (integrationId: string) => {
    setLoadingIntegration(integrationId);
    const integration = integrations.find((int) => int.id === integrationId);
    if (integration?.disabled) return; // Prevent action if disabled

    const connected = connectionList.some(
      (connection) => connection?.shop?.toLowerCase() === integrationId.toLowerCase()
    );

    if (!connected) {
      navigate(`/settings/integrations/connect/${integrationId}`);
    } else {
      const filtered = connectionList.filter(
        (connection) => connection?.shop?.toLowerCase() === integrationId.toLowerCase()
      );
      filtered.map(async (connection) => {
        await deleteConnection({ id: connection.id })
          .unwrap()
          .then((res) => {
            if (res.success) {
              getConnectionList();
            }
          });
      });
    }
  };

  const handleRequestIntegration = () => {
    setShowShareModal(true);
  };

  // Filter integrations to only show those that exist in user's shop_list
  const filteredIntegrations = integrations.filter((integration) => {
    if (!shopList || shopList.length === 0) {
      return false; // Don't show any integrations if no shop_list
    }

    return shopList.some((shop) => shop?.toLowerCase() === integration.id.toLowerCase());
  });

  return (
    <div className="integrations-page">
      {/* Header */}
      <div className="integrations-header">
        <div className="header-left" onClick={() => navigate('/settings')}>
          <img src={ArrowBack} alt="" />
          <div className="page-title">Integrations</div>
        </div>
        <div className="header-right">
          <Button onClick={handleRequestIntegration} className="request-button">
            Request Integration
          </Button>
          <Avatar isOnline={false} username={'A'} />
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="integrations-content">
        <Grid container spacing={2}>
          {filteredIntegrations.length ? (
            filteredIntegrations.map((integration) => (
              <Grid key={integration.id} className="integration-grid">
                <div className={clsx('integration-card', { 'disabled': integration.disabled })}>
                  <div className="card-content">
                    <div className="card-header">
                      <div className="logo-container">
                        <img src={integration.logo} alt={integration.name} className="logo" />
                      </div>
                      <div className="menu-button" onClick={(e) => handleMenuOpen(e, integration.id)}>
                        <img src={MoreIcon} alt="" />
                      </div>
                    </div>

                    <div className="integration-name">{integration.name}</div>

                    <div className="button-container">
                      {connectionList.some(
                        (connection) => connection?.shop?.toLowerCase() === integration.id.toLowerCase()
                      ) ? (
                        <Button
                          onClick={() => toggleConnection(integration.id)}
                          className="disconnect-button"
                          disabled={integration.disabled}
                          loading={loadingIntegration == integration.id && isLoading}
                        >
                          Disconnect
                        </Button>
                      ) : (
                        <Button
                          onClick={() => toggleConnection(integration.id)}
                          className="connect-button"
                          disabled={integration.disabled}
                        >
                          Connect
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Grid>
            ))
          ) : (
            <div>
              <div>No integration added, please add integrations</div>
            </div>
          )}
        </Grid>
      </div>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        className="integration-menu"
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem
          onClick={handleEdit}
          className="menu-item edit"
          disabled={
            !connectionList.some(
              (connection) => connection?.shop?.toLowerCase() === selectedIntegration?.toLowerCase()
            ) || integrations.find((int) => int.id === selectedIntegration)?.disabled
          }
        >
          <ListItemText
            sx={{
              color:
                connectionList.some(
                  (connection) => connection?.shop?.toLowerCase() === selectedIntegration?.toLowerCase()
                ) && !integrations.find((int) => int.id === selectedIntegration)?.disabled
                  ? '#007dfe'
                  : '#9ca3af',
            }}
          >
            Edit
          </ListItemText>
        </MenuItem>

        <MenuItem onClick={handleDisable} className="menu-item disable">
          <ListItemText sx={{ color: '#007dfe' }}>
            {integrations.find((int) => int.id === selectedIntegration)?.disabled ? 'Visible' : 'Disable'}
          </ListItemText>
        </MenuItem>

        <MenuItem onClick={handleViewOrders} className="menu-item view-orders">
          <ListItemText sx={{ color: '#10b981' }}>View Orders</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleDelete} className="menu-item delete">
          <ListItemText sx={{ color: '#ef4444' }}>Delete</ListItemText>
        </MenuItem>
      </Menu>
      <ShareModal open={showShareModal} onClose={() => setShowShareModal(false)} />
    </div>
  );
};

export default Integrations;
