import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Grid,
  Card,
  CardContent,
  Menu,
  MenuItem,
  ListItemText
} from '@mui/material';
import {
  ArrowBack,
  MoreVert,
} from '@mui/icons-material';
import { useNavigate } from 'react-router';
import { useGetConnectionListMutation } from 'api/connectionApi';
import { useSelector } from 'react-redux';
import type { RootState } from 'store';
import Avatar from 'components/Avatar';
import Shopify from 'assets/logos/shopify.svg';
import Woocommerce from 'assets/logos/Woocommerce.svg'
import Magento from 'assets/logos/Magento.svg'
import Bigcommerce from 'assets/logos/Bigcommerce.svg'
import Squarespace from 'assets/logos/Squarespace.svg'
import Prestashop from 'assets/logos/Prestashop.svg'
import Zencart from 'assets/logos/zencart.svg'
import Opencart from 'assets/logos/Opencart.svg'
import Wix from 'assets/logos/Wix.svg'
import Weebly from 'assets/logos/Weebly.svg'
import Volusion from 'assets/logos/Volusion.svg'
import Ecwid from 'assets/logos/Ecwid.svg'
import ShareModal from './Share';
import { useUpdateShopListMutation } from 'api/authApi';
import { useDeleteConnectionMutation } from 'api/connectionApi';
import './Integrations.scss';

type UserWithConnections = {
  shop_list: Array<any>;
};

const Integrations = () => {
  const navigate = useNavigate();
  const [getConnectionList] = useGetConnectionListMutation();
  const [deleteConnection] = useDeleteConnectionMutation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [updateShopList] = useUpdateShopListMutation();
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);
  const user = useSelector((state: RootState) => state.auth.user) as UserWithConnections | null;
  const connectionList = useSelector((state: RootState) => state.connection.connectionList);
  const [integrations, setIntegrations] = useState([
    {
      id: 'shopify',
      name: 'Shopify',
      logo: Shopify,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'woocommerce',
      name: 'WooCommerce',
      logo: Woocommerce,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'magento',
      name: 'Magento',
      logo: Magento,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'bigcommerce',
      name: 'BigCommerce',
      logo: Bigcommerce,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'squarespace',
      name: 'Squarespace',
      logo: Squarespace,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'prestashop',
      name: 'PrestaShop',
      logo: Prestashop,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'shipstation',
      name: 'ShipStation',
      logo: Zencart,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'opencart',
      name: 'OpenCart',
      logo: Opencart,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'wix',
      name: 'Wix',
      logo: Wix,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'weebly',
      name: 'Weebly',
      logo: Weebly,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'volusion',
      name: 'Volusion',
      logo: Volusion,
      status: 'disconnected',
      disabled: false,
    },
    {
      id: 'walmart',
      name: 'Walmart',
      logo: Ecwid,
      status: 'disconnected',
      disabled: false,
    }
  ]);

  const [showShareModal, setShowShareModal] = useState(false);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, integrationId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedIntegration(integrationId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedIntegration(null);
  };

  const handleEdit = () => {
    const integration = integrations.find(int => int.id === selectedIntegration);
    const isConnected = connectionList.some((connection: any) =>
      connection?.shop?.toLowerCase() === selectedIntegration?.toLowerCase()
    );
    
    if (!isConnected || integration?.disabled) return; // Prevent action if not connected or disabled
    
    navigate(`/settings/integrations/edit/${selectedIntegration}`);
    handleMenuClose();
  };

  const handleDisable = () => {
    setIntegrations(prev => 
      prev.map(integration => 
        integration.id === selectedIntegration 
          ? { ...integration, disabled: !integration.disabled }
          : integration
      )
    );
    handleMenuClose();
  };

  const handleViewOrders = () => {
    navigate(`/settings/integrations/import/${selectedIntegration}`);
    handleMenuClose();
  };

  const handleDelete = () => {
    const integration = integrations.find(int => int.id === selectedIntegration);
    if (integration?.disabled) return; // Prevent action if disabled

    const data = user?.shop_list.filter((shop: any) => shop?.toLowerCase() !== selectedIntegration?.toLowerCase());
    updateShopList({ shop_list: data ?? [] }).unwrap();
    handleMenuClose();
  };

  const toggleConnection = (integrationId: string) => {
    const integration = integrations.find(int => int.id === integrationId);
    if (integration?.disabled) return; // Prevent action if disabled

    const connected = connectionList.some((connection: any) =>
      connection?.shop?.toLowerCase() === integrationId.toLowerCase()
    );

    if (!connected) {
      navigate(`/settings/integrations/connect/${integrationId}`);
    } else {
      const filtered = connectionList.filter((connection: any) =>
        connection?.shop?.toLowerCase() === integrationId.toLowerCase()
      );
      filtered.map(async (connection: any) => {
        await deleteConnection(connection.id).unwrap();
      });
      getConnectionList();
    }
  };

  const handleRequestIntegration = () => {
    setShowShareModal(true);
  };

  useEffect(() => {
    getConnectionList();
  }, []);

  // Filter integrations to only show those that exist in user's shop_list
  const filteredIntegrations = integrations.filter(integration => {
    if (!user?.shop_list || user.shop_list.length === 0) {
      return false; // Don't show any integrations if no shop_list
    }

    return user.shop_list.some((shop: any) =>
      shop?.toLowerCase() === integration.id.toLowerCase()
    );
  });

  return (
    <Box className="integrations-page">
      {/* Header */}
      <Box className="integrations-header">
        <Box className="header-left">
          <IconButton onClick={() => navigate('/settings')} className="back-button">
            <ArrowBack />
          </IconButton>
          <Typography variant="h4" className="page-title">
            Integrations
          </Typography>
        </Box>
        <Box className="header-right">
          <Button
            variant="contained"
            onClick={handleRequestIntegration}
            className="request-button"
          >
            Request Integration
          </Button>
          <Avatar isOnline={false} username={'A'} />
        </Box>
      </Box>

      {/* Integrations Grid */}
      <Box className="integrations-content">
        <Grid container spacing={2}>
          {filteredIntegrations.length ? (
            filteredIntegrations.map((integration) => (
              <Grid item key={integration.id} className="integration-grid">
                <Card className={`integration-card ${integration.disabled ? 'disabled' : ''}`}>
                  <CardContent className="card-content">
                    <Box className="card-header">
                      <Box className="logo-container">
                        <img src={integration.logo} alt={integration.name} className="logo" />
                      </Box>
                      <IconButton
                        className="menu-button"
                        onClick={(e) => handleMenuOpen(e, integration.id)}
                      >
                        <MoreVert />
                      </IconButton>
                    </Box>

                    <Typography variant="h6" className="integration-name">
                      {integration.name}
                    </Typography>

                    <Box className="button-container">
                      {connectionList.some((connection: any) =>
                        connection?.shop?.toLowerCase() === integration.id.toLowerCase()
                      ) ? (
                        <Button
                          variant="outlined"
                          onClick={() => toggleConnection(integration.id)}
                          className="disconnect-button"
                          disabled={integration.disabled}
                          fullWidth
                        >
                          Disconnect
                        </Button>
                      ) : (
                        <Button
                          variant="contained"
                          onClick={() => toggleConnection(integration.id)}
                          className="connect-button"
                          disabled={integration.disabled}
                          fullWidth
                        >
                          Connect
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            <Box>
              <Typography>No integration added, please add integrations</Typography>
            </Box>
          )}
        </Grid>
      </Box>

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
            !connectionList.some((connection: any) =>
              connection?.shop?.toLowerCase() === selectedIntegration?.toLowerCase()
            ) || integrations.find(int => int.id === selectedIntegration)?.disabled
          }
        >
          <ListItemText sx={{ 
            color: connectionList.some((connection: any) =>
              connection?.shop?.toLowerCase() === selectedIntegration?.toLowerCase()
            ) && !integrations.find(int => int.id === selectedIntegration)?.disabled 
              ? '#007dfe' 
              : '#9ca3af' 
          }}>
            Edit
          </ListItemText>
        </MenuItem>

        <MenuItem onClick={handleDisable} className="menu-item disable">
          <ListItemText sx={{ color: '#007dfe' }}>
            {integrations.find(int => int.id === selectedIntegration)?.disabled ? 'Visible' : 'Disable'}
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
    </Box>
  );
};

export default Integrations;

