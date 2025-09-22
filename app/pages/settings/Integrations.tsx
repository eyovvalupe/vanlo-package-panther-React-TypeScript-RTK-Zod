import {
  Box,
  Typography,
  Button,
  IconButton,
  Grid,
  Card,
  CardContent,
  Chip
} from '@mui/material';
import { ArrowBack, MoreVert } from '@mui/icons-material';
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

  const integrations = [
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
      status: 'connected',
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
      status: 'connected',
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
      status: 'connected',
      isVendorCard: false
    },
    {
      id: 'weebly',
      name: 'Weebly',
      logo: Weebly,
      status: 'connected',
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
      status: 'connected',
      isVendorCard: false
    }
  ];

  const handleConnect = (integrationId: string) => {
    console.log('Connecting to:', integrationId);
  };

  const handleDisconnect = (integrationId: string) => {
    console.log('Disconnecting from:', integrationId);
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
                    <IconButton className="menu-button">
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
                        onClick={() => handleDisconnect(integration.id)}
                        className="disconnect-button"
                        fullWidth
                      >
                        Disconnect
                      </Button>
                    ) : (
                      <Button
                        variant="contained"
                        onClick={() => handleConnect(integration.id)}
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
    </Box>
  );
};

export default Integrations;
