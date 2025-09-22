import { useState } from 'react';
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
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  ArrowBack,
  MoreVert,
  Edit,
  Block,
  Visibility,
  Delete
} from '@mui/icons-material';
import { useNavigate } from 'react-router';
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
import './Integrations.scss';

const Integrations = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedIntegration, setSelectedIntegration] = useState<string | null>(null);

  const [integrations, setIntegrations] = useState(
    [
      {
        id: 'shopify',
        name: 'Shopify',
        logo: Shopify,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'woocommerce',
        name: 'WooCommerce',
        logo: Woocommerce,
        status: 'disconnected',
        isVendorCard: true
      },
      {
        id: 'magento',
        name: 'Magento',
        logo: Magento,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'bigcommerce',
        name: 'BigCommerce',
        logo: Bigcommerce,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'squarespace',
        name: 'Squarespace',
        logo: Squarespace,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'prestashop',
        name: 'PrestaShop',
        logo: Prestashop,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'zencart',
        name: 'Zen Cart',
        logo: Zencart,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'opencart',
        name: 'OpenCart',
        logo: Opencart,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'wix',
        name: 'Wix',
        logo: Wix,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'weebly',
        name: 'Weebly',
        logo: Weebly,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'volusion',
        name: 'Volusion',
        logo: Volusion,
        status: 'disconnected',
        isVendorCard: false
      },
      {
        id: 'ecwid',
        name: 'Ecwid',
        logo: Ecwid,
        status: 'disconnected',
        isVendorCard: false
      }
    ]
  )

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, integrationId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedIntegration(integrationId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedIntegration(null);
  };

  const handleEdit = () => {
    console.log('Edit integration:', selectedIntegration);
    handleMenuClose();
  };

  const handleDisable = () => {
    console.log('Disable integration:', selectedIntegration);
    handleMenuClose();
  };

  const handleViewOrders = () => {
    console.log('View orders for:', selectedIntegration);
    handleMenuClose();
  };

  const handleDelete = () => {
    console.log('Delete integration:', selectedIntegration);
    handleMenuClose();
  };

  const toggleConnection = (integrationId: string) => {
    setIntegrations(prev => 
      prev.map(integration => 
        integration.id === integrationId 
          ? { 
              ...integration, 
              status: integration.status === 'connected' ? 'disconnected' : 'connected' 
            }
          : integration
      )
    );
  };

  const handleRequestIntegration = () => {
    console.log('Request new integration');
  };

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
          {integrations.map((integration) => (
            <Grid item key={integration.id} className="integration-grid">
              <Card className={`integration-card`}>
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
                    {integration.status === 'connected' ? (
                      <Button
                        variant="outlined"
                        onClick={() => toggleConnection(integration.id)}
                        className="disconnect-button"
                        fullWidth
                      >
                        Disconnect
                      </Button>
                    ) : (
                      <Button
                        variant="contained"
                        onClick={() => toggleConnection(integration.id)}
                        className="connect-button"
                        fullWidth
                      >
                        Connect
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* More Actions Menu */}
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
        <MenuItem onClick={handleEdit} className="menu-item edit">
          <ListItemIcon>
            <Edit />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleDisable} className="menu-item disable">
          <ListItemIcon>
            <Block />
          </ListItemIcon>
          <ListItemText>Disable</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleViewOrders} className="menu-item view-orders">
          <ListItemIcon>
            <Visibility />
          </ListItemIcon>
          <ListItemText>View Orders</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleDelete} className="menu-item delete">
          <ListItemIcon>
            <Delete />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default Integrations;

