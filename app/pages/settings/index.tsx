import { Box, Paper, Typography, List, ListItem, ListItemIcon, ListItemText, IconButton } from '@mui/material';
import { ChevronRight } from '@mui/icons-material';
import PersonIcon from 'assets/icons/PersonIcon.svg';
import SettingsIcon from 'assets/icons/SettingsIcon.svg';
import IntegrationIcon from 'assets/icons/IntegrationIcon.svg';
import PaymentIcon from 'assets/icons/PaymentIcon.svg';
import PackageIcon from 'assets/icons/PackageIcon.svg';
import AddressIcon from 'assets/icons/AddressIcon.svg';
import EmailIcon from 'assets/icons/EmailIcon.svg';
import NotificationIcon from 'assets/icons/NotificationIcon.svg';
import OnlineIcon from 'assets/icons/OnlineIcon.svg';
import './Settings.scss';

const Settings = () => {
  const settingsItems = [
    {
      icon: <img src={PersonIcon} alt="" />,
      title: 'Account Settings',
      description: 'Update your login, password, 2FA',
      onClick: () => console.log('Account Settings clicked')
    },
    {
      icon: <img src={SettingsIcon} alt="" />,
      title: 'General Settings',
      description: 'Adjust label settings and export file formats',
      onClick: () => console.log('General Settings clicked')
    },
    {
      icon: <img src={IntegrationIcon} alt="" />,
      title: 'Integrations',
      description: 'Connect ecommerce platforms and synchronize orders',
      onClick: () => console.log('Integrations clicked')
    },
    {
      icon: <img src={PaymentIcon} alt='' />,
      title: 'Payment Method',
      description: 'Choose how you\'ll pay for the postage',
      onClick: () => console.log('Payment Method clicked')
    },
    {
      icon: <img src={PackageIcon} alt='' />,
      title: 'Saved Packages',
      description: 'Create and modify your most commonly shipped packages',
      onClick: () => console.log('Saved Packages clicked')
    },
    {
      icon: <img src={AddressIcon} alt='' />,
      title: 'Ship From Addresses',
      description: 'Set your physical and return addresses',
      onClick: () => console.log('Saved Packages clicked')
    },
    {
      icon: <img src={EmailIcon} alt='' />,
      title: 'Email Settings',
      description: 'Create shipment notification emails to send to your recipients',
      onClick: () => console.log('Saved Packages clicked')
    },
    {
      icon: <img src={NotificationIcon} alt='' />,
      title: 'Notifications',
      description: 'Choose which emails you want to receive from Package Panther',
      onClick: () => console.log('Saved Packages clicked')
    },
  ];

  return (
    <Box className="settings-page">
      <Box className="settings-header">
        <Typography variant="h4" className="settings-title">
          Settings
        </Typography>
        <Box className="user-avatar">
          A
          <Box className="online-icon">
            <img src={OnlineIcon} alt="" />
          </Box>
        </Box>
      </Box>

      <Paper className="settings-container">
        <List className="settings-list">
          {settingsItems.map((item, index) => (
            <ListItem 
              key={index}
              className="settings-item"
              onClick={item.onClick}
            >
              <ListItemIcon className="settings-icon">
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography variant="h6" className="settings-item-title">
                    {item.title}
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" className="settings-item-description">
                    {item.description}
                  </Typography>
                }
              />
              <IconButton className="chevron-icon">
                <ChevronRight />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default Settings;