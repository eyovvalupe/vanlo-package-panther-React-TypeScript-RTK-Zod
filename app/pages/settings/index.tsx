import PersonIcon from 'assets/icons/PersonIcon.svg';
import SettingsIcon from 'assets/icons/SettingsIcon.svg';
import IntegrationIcon from 'assets/icons/IntegrationIcon.svg';
import PaymentIcon from 'assets/icons/PaymentIcon.svg';
import PackageIcon from 'assets/icons/PackageIcon.svg';
import AddressIcon from 'assets/icons/AddressIcon.svg';
import EmailIcon from 'assets/icons/EmailIcon.svg';
import NotificationIcon from 'assets/icons/NotificationIcon.svg';
import Avatar from 'components/Avatar';
import { useNavigate } from 'react-router';
import ArrowRight from 'assets/icons/ArrowRight.svg';
import './Settings.scss';

const Settings = () => {
  const navigate = useNavigate();

  const settingsItems = [
    {
      icon: <img src={PersonIcon} alt="" />,
      title: 'Account Settings',
      description: 'Update your login, password, 2FA',
      onClick: () => navigate('/settings/account'),
    },
    {
      icon: <img src={SettingsIcon} alt="" />,
      title: 'General Settings',
      description: 'Adjust label settings and export file formats',
      onClick: () => navigate('/settings/general'),
    },
    {
      icon: <img src={IntegrationIcon} alt="" />,
      title: 'Integrations',
      description: 'Connect ecommerce platforms and synchronize orders',
      onClick: () => navigate('/settings/integrations'),
    },
    {
      icon: <img src={PaymentIcon} alt="" />,
      title: 'Payment Method',
      description: "Choose how you'll pay for the postage",
      onClick: () => navigate('/settings/payment'),
    },
    {
      icon: <img src={PackageIcon} alt="" />,
      title: 'Saved Packages',
      description: 'Create and modify your most commonly shipped packages',
      onClick: () => console.log('Saved Packages clicked'),
    },
    {
      icon: <img src={AddressIcon} alt="" />,
      title: 'Ship From Addresses',
      description: 'Set your physical and return addresses',
      onClick: () => console.log('Saved Packages clicked'),
    },
    {
      icon: <img src={EmailIcon} alt="" />,
      title: 'Email Settings',
      description: 'Create shipment notification emails to send to your recipients',
      onClick: () => console.log('Saved Packages clicked'),
    },
    {
      icon: <img src={NotificationIcon} alt="" />,
      title: 'Notifications',
      description: 'Choose which emails you want to receive from Package Panther',
      onClick: () => console.log('Saved Packages clicked'),
    },
  ];

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h4 className="settings-title">Settings</h4>
        <Avatar isOnline={false} username={'A'} />
      </div>

      <div className="settings-container">
        <div className="settings-list">
          {settingsItems.map((item, index) => (
            <div key={index} className="settings-item" onClick={item.onClick}>
              <div className="settings-icon">{item.icon}</div>
              <div>
                <div className="settings-item-title">{item.title}</div>
                <div className="settings-item-description">{item.description}</div>
              </div>
              <div className="chevron-icon">
                <img src={ArrowRight} alt="" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Settings;
