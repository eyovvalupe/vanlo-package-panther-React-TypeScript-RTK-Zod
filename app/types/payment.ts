export type CreatePaymentMethod =
  | {
      paymentMethod: {
        type: 'BankCard';
        stripeSourceId: string; // required for card
        name?: string;
        external?: boolean;
      };
    }
  | {
      paymentMethod: {
        type: 'BankAccount';
        name: string; // required for bank
        accountNumber?: string; // for manual entry
        routingNumber?: string; // for manual entry
        plaidToken?: string; // for Plaid integration
        plaidId?: string; // for Plaid integration
        external?: boolean;
      };
    };

// Transformed response (camelCase)
export interface CreatePaymentMethodResponse {
  success: boolean;
  message: string;
  paymentMethod: {
    id: number;
    createdAt: string;
    cardType: string;
    // add more fields if your API returns them
  };
}

// Transformed response (camelCase)
export interface LinkTokenResponse {
  linkToken: string;
  user: object;
  clientName: string;
  products: Array<string>;
  countryCodes: Array<string>;
  language: string;
}
