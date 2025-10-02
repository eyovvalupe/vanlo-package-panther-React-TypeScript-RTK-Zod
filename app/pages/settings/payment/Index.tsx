import { useState } from 'react';
import { useNavigate } from 'react-router';
import Avatar from 'components/Avatar';
import PayPalIcon from 'assets/icons/PayPalIcon.svg';
import AmexIcon from 'assets/icons/AmexIcon.svg';
import Erase from 'assets/icons/Erase.svg';
import Delete from 'assets/icons/Delete.svg';
import Modal from 'components/Modal';
import './Payment.scss';
import StripeComponent from './stripe/Index';
// import PlaidCheckoutFormComponent from './plaid/Index';
import { Button } from 'components';
import ArrowBack from 'assets/icons/ArrowBack.svg';
import Selector from 'components/Selector';

const PaymentMethod = () => {
  const navigate = useNavigate();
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
    <div className="payment-method-page">
      {/* Header */}
      <div className="payment-header">
        <div className="header-left" onClick={() => navigate('/settings')}>
          <div className="header-left">
            <img src={ArrowBack} alt="" />
            <div className="page-title">Payment Method</div>
          </div>
        </div>
        <div className="header-right">
          <Button onClick={handleAddPaymentMethod} className="add-button">
            Add Payment Method
          </Button>
          <Avatar isOnline={false} username={'A'} />
        </div>
      </div>

      {/* Payment Methods List */}
      <div className="payment-content">
        <div className="payment-container">
          {paymentMethods.map((method) => (
            <div key={method.id} className="payment-card">
              <div className="card-content">
                <div className="payment-info">
                  <div className="payment-icon">
                    <img src={method.icon} alt={method.name} />
                  </div>
                  <div className="payment-details">
                    <div className="payment-name">{method.name}</div>
                    <div className="payment-subtitle">{method.email || method.details}</div>
                  </div>
                </div>
                <div className="payment-actions">
                  <Button
                    onClick={() => handleMakeDefault(method.id)}
                    className={method.isDefault ? 'default-button' : 'make-default-button'}
                  >
                    Make Default
                  </Button>
                  <Button onClick={() => handleRename(method.id)} className="rename-button">
                    <div className="erase-icon">
                      <img src={Erase} alt="" />
                    </div>
                    Rename
                  </Button>
                  <Button onClick={() => handleDelete(method.id)} className="delete-button">
                    <div className="delete-icon">
                      <img src={Delete} alt="" />
                    </div>
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Default Payment Amount Section */}
        <div className="default-amount-section">
          <div className="section-title">Choose Your Default Payment Amount</div>
          <div className="section-description">
            Tired of tons of small transactions on your statement? Set a default payment amount to add extra funds to
            your account balance by default, so you don't need to fund your account as often.{' '}
            <a href="#" className="learn-more-link">
              Learn more here!
            </a>
          </div>
          <Selector
            onChange={(e) => console.log(e.target.value)}
            options={[
              { value: '20', label: '$20' },
              { value: '50', label: '$50' },
              { value: '100', label: '$100' },
              { value: '250', label: '$250' },
              { value: '500', label: '$500' },
            ]}
          />
        </div>
      </div>
      <Modal open={showModal} showCloseButton={false} disableBackdropClick={true} onClose={() => {}}>
        <StripeComponent onClose={() => setShowModal(false)} />
        {/* <PlaidCheckoutFormComponent publicKey={import.meta.env.VITE_PLAID_PK} /> */}
      </Modal>
    </div>
  );
};

export default PaymentMethod;
