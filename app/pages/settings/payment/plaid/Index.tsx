import React, { useEffect, useState, useCallback } from 'react';
import { PlaidLink, type PlaidLinkOnSuccessMetadata } from 'react-plaid-link';
import { Button } from 'components';
import { useLinkTokenMutation } from 'api/paymentMethodApi';
import type { CreatePaymentMethod, LinkTokenResponse } from 'types/payment';
import { useCreatePaymentMethodMutation } from 'api/paymentMethodApi';

type PlaidCheckoutFormProps = {
  publicKey?: string;
  env?: string;
  bankAccountType?: string;
  external?: boolean;
};

const PlaidCheckoutFormComponent: React.FC<PlaidCheckoutFormProps> = ({
  publicKey,
  env,
  bankAccountType,
  external,
}) => {
  const [isBusy, setIsBusy] = useState(true);
  const [linkToken, setLinkToken] = useState<string | undefined>();
  const [linkTokenMutation] = useLinkTokenMutation();
  const [createPaymentMethod] = useCreatePaymentMethodMutation();

  // Fetch link token on mount
  useEffect(() => {
    linkTokenMutation()
      .unwrap()
      .then((response: LinkTokenResponse) => {
        setLinkToken(response.linkToken);
        setIsBusy(false);
      });
  }, [linkTokenMutation]);

  const onSubmit = useCallback(
    async (plaidToken: string, metadata: PlaidLinkOnSuccessMetadata) => {
      setIsBusy(true);
      const body: CreatePaymentMethod =
        bankAccountType === 'BankCard'
          ? {
              paymentMethod: {
                type: 'BankCard',
                stripeSourceId: plaidToken, // Note: This might need adjustment based on your Plaid integration
                name: metadata.institution?.name,
                external,
              },
            }
          : {
              paymentMethod: {
                type: 'BankAccount',
                name: metadata.institution?.name,
                plaidToken,
                plaidId: metadata.accounts,
                external,
              },
            };
      createPaymentMethod(body).then(() => setIsBusy(false));
    },
    [bankAccountType, external, createPaymentMethod]
  );

  if (!publicKey) return <div>Missing Plaid keys!</div>;
  if (isBusy) return <div>Loading...</div>;

  return (
    <div className="v-padding-2 v-center v-grids v-grid-column">
      {isBusy ? (
        <Button onClick={undefined}>ADD NEW ACCOUNT</Button>
      ) : (
        <PlaidLink
          className="v-plaid-button"
          clientName="Vanlo"
          env={env || 'sandbox'}
          product={['auth']}
          token={linkToken || ''}
          onExit={() => null}
          onSuccess={(token, metadata) => onSubmit(token, metadata)}
        >
          <Button>ADD WITH PLAID</Button>
        </PlaidLink>
      )}
    </div>
  );
};

export default PlaidCheckoutFormComponent;
