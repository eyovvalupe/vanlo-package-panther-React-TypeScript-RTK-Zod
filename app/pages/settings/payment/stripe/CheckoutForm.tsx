import React, { useState, useRef } from 'react';
import { CardNumberElement, CardExpiryElement, CardCvcElement, useStripe, useElements } from '@stripe/react-stripe-js';
import type { CreatePaymentMethodRequest } from 'api/paymentMethodApi';
import { useCreatePaymentMethodMutation } from 'api/paymentMethodApi';
import toast from 'react-hot-toast';
import { Button, Form, FormItem, Input } from 'components';
import type { UseFormReturn } from 'react-hook-form';
import CrossIcon from 'assets/icons/CrossIcon.svg'
import './CheckoutForm.scss';
import Selector from 'components/Selector';
import BackIcon from 'assets/icons/ArrowBack.svg'
import { stripeSchema } from 'utils/validation';

const ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#131927',
      '::placeholder': { color: '#a0aec0' },
    },
    invalid: { color: '#e53e3e' },
  },
};

interface CheckoutFormProps {
  onSuccess?: () => void;
  onClose: () => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({onClose}) => {
  const stripe = useStripe();
  const elements = useElements();
  const formRef = useRef<UseFormReturn | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createPaymentMethod] = useCreatePaymentMethodMutation();

  const handleSubmit = async () => {
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    const data = formRef.current?.getValues();

    const cardElement = elements.getElement(CardNumberElement);
    if (!cardElement) return;

    const { error: stripeError, token } = await stripe.createToken(cardElement, {
      name: data?.name,
      address_country: data?.country,
      address_zip: data?.zipcode,
    });

    if (stripeError) {
      setError(stripeError.message || 'Something went wrong');
      setLoading(false);
      return;
    }

    if (token) {
      const data: CreatePaymentMethodRequest = {
        payment_method: {
          type: 'BankCard',
          stripe_source_id: token.id, // use the token ID
        },
      };

      try {
        const res = await createPaymentMethod(data).unwrap();
        console.log('res =======>>>', res);
        toast.success('Payment method created successfully!');
      } catch (err) {
        console.error(err);
        toast.error('Failed to create payment method');
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  };

  return (
    <div className='check-container'>
      <div className='stripe-header'>
        <div className='header-title'>Add New Card</div>
        <div className='close-icon' onClick={() => {onClose; console.log('close');}}><img src={CrossIcon} alt="" /></div>
      </div>
      <Form ref={formRef} onSubmit={handleSubmit} className="stripe-form" schema={stripeSchema}>
        {/* Card Number */}
        <div className='stripe-card'>
          <label className="card-title">Card Number</label>
          <div className="stripe-input">
            <CardNumberElement options={ELEMENT_OPTIONS} />
          </div>
        </div>

        {/* CVV + Expiration */}
        <div className="cvv-expiration">
          <div className='cvv'>
            <label className="card-title">
              CVV <span>*</span>
            </label>
            <div className="stripe-input">
              <CardCvcElement options={ELEMENT_OPTIONS} />
            </div>
          </div>
          <div className='expire'>
            <label className="card-title">
              Expiration date <span>*</span>
            </label>
            <div className="stripe-input">
              <CardExpiryElement options={ELEMENT_OPTIONS} />
            </div>
          </div>
        </div>

        {/* Name on Card */}
        <div className='name-on-card'>
          <label className="card-title">
            Name On Card <span>*</span>
          </label>
          <FormItem name='name'>
            <Input
              type="text"
              required
              className="card-number"
            />
          </FormItem>
        </div>

        {/* Country */}
        <div className='country'>
          <label className="card-title">Country</label>
          <FormItem name='country'>
            <Selector
              options={[
                { value: 'us', label: 'United States' },
                { value: 'ca', label: 'Canada' },
                { value: 'uk', label: 'United Kingdom' },
              ]}
            />
          </FormItem>
        </div>

        {/* Billing Zipcode */}
        <div className='zipcode'>
          <label className="card-title">
            Billing Zipcode <span>*</span>
          </label>
          <FormItem name='zipcode'>
            <Input
              type="text"
              className="card-number"
            />
          </FormItem>
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm">{error}</p>}

        <div className="stripe-action">
          <div className='back-button' onClick={() => {}}>
            <img src={BackIcon} alt="" />
            <span>Back</span>
          </div>
          <Button
            type="submit"
            disabled={loading || !stripe}
            className="submit-button"
          >
            {loading ? 'Processing...' : 'Pay & Add Card'}
          </Button>
        </div>
      </Form>
    </div>
  );
};
