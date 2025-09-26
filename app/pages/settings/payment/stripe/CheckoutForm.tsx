import React, { useState } from "react";
import {
    CardNumberElement,
    CardExpiryElement,
    CardCvcElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";
import type { CreatePaymentMethodRequest } from "api/paymentMethodApi";
import { useCreatePaymentMethodMutation } from "api/paymentMethodApi";
import toast from "react-hot-toast";
import { Button, Form, Input } from "components";
import './CheckoutForm.scss'

const ELEMENT_OPTIONS = {
    style: {
        base: {
            fontSize: "16px",
            color: "#1a202c",
            "::placeholder": { color: "#a0aec0" },
        },
        invalid: { color: "#e53e3e" },
    },
};

export const CheckoutForm: React.FC = () => {
    const stripe = useStripe();
    const elements = useElements();

    const [name, setName] = useState("");
    const [country, setCountry] = useState("US");
    const [zip, setZip] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [createPaymentMethod] = useCreatePaymentMethodMutation();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setLoading(true);
        setError(null);

        const cardElement = elements.getElement(CardNumberElement);
        if (!cardElement) return;

        // 🔑 Use createToken instead of createPaymentMethod
        const { error: stripeError, token } = await stripe.createToken(cardElement, {
            name,
            address_country: country,
            address_zip: zip,
        });

        if (stripeError) {
            setError(stripeError.message || "Something went wrong");
            setLoading(false);
            return;
        }

        if (token) {
            const data: CreatePaymentMethodRequest = {
                payment_method: {
                    type: "BankCard",
                    stripe_source_id: token.id, // use the token ID
                },
            };

            try {
                const res = await createPaymentMethod(data).unwrap();
                console.log("res =======>>>", res);
                toast.success("Payment method created successfully!");
            } catch (err: any) {
                console.error(err);
                toast.error("Failed to create payment method");
            } finally {
                setLoading(false);
            }
        } else {
            setLoading(false);
        }
    };

    return (
        <Form onSubmit={handleSubmit} className="check-container">
            {/* Card Number */}
            <div>
                <label className="block text-sm font-medium">Card Number</label>
                <div className="mt-1 p-2 border rounded-lg bg-gray-50">
                    <CardNumberElement options={ELEMENT_OPTIONS} />
                </div>
            </div>

            {/* CVV + Expiration */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium">
                        CVV <span className="text-red-500">*</span>
                    </label>
                    <div className="mt-1 p-2 border rounded-lg bg-gray-50">
                        <CardCvcElement options={ELEMENT_OPTIONS} />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium">
                        Expiration date <span className="text-red-500">*</span>
                    </label>
                    <div className="mt-1 p-2 border rounded-lg bg-gray-50">
                        <CardExpiryElement options={ELEMENT_OPTIONS} />
                    </div>
                </div>
            </div>

            {/* Name on Card */}
            <div>
                <label className="block text-sm font-medium">
                    Name On Card <span className="text-red-500">*</span>
                </label>
                <Input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="mt-1 block w-full rounded-lg border p-2 bg-gray-50"
                />
            </div>

            {/* Country */}
            <div>
                <label className="block text-sm font-medium">Country</label>
                <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-1 block w-full rounded-lg border p-2 bg-gray-50"
                >
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                    {/* Add more countries */}
                </select>
            </div>

            {/* Billing Zipcode */}
            <div>
                <label className="block text-sm font-medium">
                    Billing Zipcode <span className="text-red-500">*</span>
                </label>
                <Input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    required
                    className="mt-1 block w-full rounded-lg border p-2 bg-gray-50"
                />
            </div>

            {/* Error Message */}
            {error && <p className="text-red-500 text-sm">{error}</p>}

            <div className="flex">
                <p>{"<- Back"}</p>
                <Button
                    type="submit"
                    disabled={loading || !stripe}
                    className="w-full rounded-lg bg-blue-600 text-white py-2 font-medium hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Processing..." : "Submit Payment"}
                </Button>
            </div>
        </Form>
    );
};
