import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { CheckoutForm } from './CheckoutForm';

interface CheckoutFormProps {
  onSuccess?: () => void;
  onClose: () => void;
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK);

const StripeComponent: React.FC<CheckoutFormProps> = ({ onClose }) => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm onClose={onClose} />
    </Elements>
  );
};

export default StripeComponent;
