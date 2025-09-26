import React from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { CheckoutForm } from './CheckoutForm';

interface CheckoutFormProps {
    onSuccess?: () => void;
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK);

const StripeComponent: React.FC<CheckoutFormProps> = () => {
    return (
        <Elements stripe={stripePromise}>
            <CheckoutForm />
        </Elements>
    )
}

export default StripeComponent;