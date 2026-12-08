/**
 * AROMA ROYALE — Payment Integration Architecture (API-Ready Test Mode)
 *
 * SECURITY NOTICE:
 * This frontend module NEVER processes real bank card credentials or simulates
 * a confirmed real bank settlement. Online payments (Click / Payme) must be
 * initialized and verified via a secure backend server using signed merchant
 * credentials and server-to-server webhooks (Prepare/Complete for Click,
 * JSON-RPC CheckPerformTransaction/CreateTransaction/PerformTransaction for Payme).
 */

export const PAYMENT_PROVIDERS = {
  click: {
    id: 'click',
    name: 'Click Evolution (Test Mode)',
    currency: 'UZS',
    mode: 'TEST_SANDBOX',
    endpointPlaceholder: '/api/v1/payments/click/initiate',
    webhookPlaceholder: '/api/v1/payments/click/webhook',
    description:
      'API-ready structure for Click merchant checkout. In production, the backend creates an invoice and verifies Prepare/Complete callbacks.'
  },
  payme: {
    id: 'payme',
    name: 'Payme Business (Test Mode)',
    currency: 'UZS',
    mode: 'TEST_SANDBOX',
    endpointPlaceholder: '/api/v1/payments/payme/initiate',
    webhookPlaceholder: '/api/v1/payments/payme/json-rpc',
    description:
      'API-ready structure for Payme Subscribe/Merchant API. Amounts are converted to tiyin (amountUZS * 100) and verified server-side.'
  }
};

/**
 * Builds an API-ready test-mode payment intent payload without simulating a real bank charge.
 */
export const buildOnlinePaymentIntent = ({ providerId, amountUZS, customerName, customerPhone }) => {
  const provider = PAYMENT_PROVIDERS[providerId] || PAYMENT_PROVIDERS.payme;
  const merchantOrderRef = `TEST-INV-${Date.now().toString().slice(-6)}`;

  return {
    mode: 'TEST_MODE_NOT_CHARGED',
    provider: provider.id,
    providerName: provider.name,
    merchantOrderRef,
    amountUZS,
    amountTiyin: Math.round(amountUZS * 100),
    currency: 'UZS',
    customer: {
      name: customerName,
      phone: customerPhone
    },
    apiContract: {
      createIntentEndpoint: provider.endpointPlaceholder,
      serverVerificationEndpoint: provider.webhookPlaceholder,
      requiresServerSideSignature: true,
      realBankTransactionExecuted: false
    },
    status: 'AWAITING_SERVER_VERIFICATION'
  };
};

/**
 * Returns human-readable payment arrangement labels for demo orders.
 */
export const resolveDemoPaymentStatus = (paymentMethod, providerId) => {
  if (paymentMethod === 'cash') {
    return 'Cash on Delivery / Pickup (Demo)';
  }
  if (paymentMethod === 'card_terminal') {
    return 'Bank Card Terminal at Handover (Demo)';
  }
  const providerName = providerId === 'click' ? 'Click' : 'Payme';
  return `${providerName} Test Mode — Pending Server Verification`;
};
