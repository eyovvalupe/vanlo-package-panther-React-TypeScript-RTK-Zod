import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Card,
  CardContent,
  Select,
  MenuItem,
  FormControl,
  Link,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router';
import Avatar from 'components/Avatar';
import PayPalIcon from 'assets/icons/PayPalIcon.svg';
import AmexIcon from 'assets/icons/AmexIcon.svg';
import Erase from 'assets/icons/Erase.svg';
import Delete from 'assets/icons/Delete.svg';
import Modal from 'components/Modal';
import './Payment.scss';
import StripeComponent from './stripe/Index';

const PaymentMethod = () => {
  const navigate = useNavigate();
  const [defaultAmount, setDefaultAmount] = useState('20');
  const [showModal, setShowModal] = useState(false);

  const paymentMethods = [
    {
      id: 'paypal',
      name: 'PayPal',
      email: 'shane.sear@icloud.com',
      icon: PayPalIcon,
      isDefault: true,
    },
    {
      id: 'amex',
      name: 'American Express (Default)',
      details: 'Ending in 1002 (1/26)',
      icon: AmexIcon,
      isDefault: false,
    },
  ];

  const handleMakeDefault = (id: string) => {
    console.log('Make default:', id);
  };

  const handleRename = (id: string) => {
    console.log('Rename:', id);
  };

  const handleDelete = (id: string) => {
    console.log('Delete:', id);
  };

  const handleAddPaymentMethod = () => {
    setShowModal(true);
  };

  return (
    <Box className="payment-method-page">
      {/* Header */}
      <Box className="payment-header">
        <Box className="header-left">
          <IconButton onClick={() => navigate('/settings')} className="back-button">
            <ArrowBack />
          </IconButton>
          <Typography variant="h4" className="page-title">
            Payment Method
          </Typography>
        </Box>
        <Box className="header-right">
          <Button variant="contained" onClick={handleAddPaymentMethod} className="add-button">
            Add Payment Method
          </Button>
          <Avatar isOnline={false} username={'A'} />
        </Box>
      </Box>

      {/* Payment Methods List */}
      <Box className="payment-content">
        <Box className="payment-container">
          {paymentMethods.map((method) => (
            <Card key={method.id} className="payment-card">
              <CardContent className="card-content">
                <Box className="payment-info">
                  <Box className="payment-icon">
                    <img src={method.icon} alt={method.name} />
                  </Box>
                  <Box className="payment-details">
                    <Typography variant="h6" className="payment-name">
                      {method.name}
                    </Typography>
                    <Typography variant="body2" className="payment-subtitle">
                      {method.email || method.details}
                    </Typography>
                  </Box>
                </Box>
                <Box className="payment-actions">
                  <Button
                    variant="outlined"
                    onClick={() => handleMakeDefault(method.id)}
                    className={method.isDefault ? 'default-button' : 'make-default-button'}
                  >
                    Make Default
                  </Button>
                  <Button variant="text" onClick={() => handleRename(method.id)} className="rename-button">
                    <Box className="erase-icon">
                      <img src={Erase} alt="" />
                    </Box>
                    Rename
                  </Button>
                  <Button variant="text" onClick={() => handleDelete(method.id)} className="delete-button">
                    <Box className="delete-icon">
                      <img src={Delete} alt="" />
                    </Box>
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Default Payment Amount Section */}
        <Box className="default-amount-section">
          <Typography variant="h6" className="section-title">
            Choose Your Default Payment Amount
          </Typography>
          <Typography variant="body2" className="section-description">
            Tired of tons of small transactions on your statement? Set a default payment amount to add extra funds to
            your account balance by default, so you don't need to fund your account as often.{' '}
            <Link href="#" className="learn-more-link">
              Learn more here!
            </Link>
          </Typography>
          <FormControl className="amount-select">
            <Select value={defaultAmount} onChange={(e) => setDefaultAmount(e.target.value)} displayEmpty>
              <MenuItem value="20">$20</MenuItem>
              <MenuItem value="50">$50</MenuItem>
              <MenuItem value="100">$100</MenuItem>
              <MenuItem value="250">$250</MenuItem>
              <MenuItem value="500">$500</MenuItem>
              <MenuItem value="1000">$1000</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>
      <Modal open={showModal} onClose={() => setShowModal(false)} title="Add New Card" className="payment-modal">
        <StripeComponent />
      </Modal>
    </Box>
  );
};

export default PaymentMethod;
