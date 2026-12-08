/**
 * AROMA ROYALE — Order Service (Demo LocalStorage Persistence + API-ready structure)
 * Note: Replace LocalStorage operations with authenticated REST/GraphQL endpoints in production.
 */

const ORDERS_KEY = 'aroma_royale_orders_v1';
const PENDING_CHECKOUT_KEY = 'aroma_royale_pending_checkout_v1';

const SEED_DEMO_ORDERS = [
  {
    id: 'AR-2026-8412',
    createdAt: '2026-12-02T14:25:00.000Z',
    userId: 'demo-user-01',
    customer: {
      fullName: 'Alisher Karimov',
      phone: '+998 90 123 45 67',
      address: 'Demo Address Line (Sample Order)',
      instructions: 'Please include extra napkins.'
    },
    deliveryMethod: 'delivery',
    paymentMethod: 'cash',
    paymentProvider: null,
    paymentStatus: 'Paid on Delivery (Demo)',
    status: 'Completed',
    items: [
      { id: 'cof-01', name: 'Royale Gold Espresso', price: 34000, quantity: 2, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80' },
      { id: 'des-01', name: 'Classic Espresso Tiramisu Royale', price: 58000, quantity: 2, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80' }
    ],
    promoCode: 'WELCOME10',
    subtotal: 184000,
    discountAmount: 18400,
    deliveryFee: 25000,
    total: 190600
  },
  {
    id: 'AR-2026-8419',
    createdAt: '2026-12-03T18:10:00.000Z',
    userId: 'demo-user-01',
    customer: {
      fullName: 'Madina Usmanova',
      phone: '+998 93 555 20 10',
      address: 'Pickup at AROMA ROYALE',
      instructions: 'Ready around 19:00'
    },
    deliveryMethod: 'pickup',
    paymentMethod: 'card_terminal',
    paymentProvider: null,
    paymentStatus: 'Card Terminal at Pickup (Demo)',
    status: 'Preparing',
    items: [
      { id: 'main-01', name: 'Prime Filet Mignon Espresso Jus', price: 189000, quantity: 1, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80' },
      { id: 'pas-01', name: 'Tagliatelle al Tartufo Nero', price: 115000, quantity: 1, image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80' }
    ],
    promoCode: null,
    subtotal: 304000,
    discountAmount: 0,
    deliveryFee: 0,
    total: 304000
  }
];

export const ORDER_STATUSES = ['Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'];

export const generateOrderNumber = () => {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AR-${year}-${rand}`;
};

export const getOrders = () => {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.warn('Error loading orders:', err);
  }
  localStorage.setItem(ORDERS_KEY, JSON.stringify(SEED_DEMO_ORDERS));
  return SEED_DEMO_ORDERS;
};

export const getOrdersByUser = (userId) => {
  const all = getOrders();
  if (!userId) return all;
  return all.filter((o) => o.userId === userId || o.userId === 'guest');
};

export const getOrderById = (orderId) => {
  return getOrders().find((o) => o.id === orderId) || null;
};

export const createOrder = (orderPayload) => {
  const orders = getOrders();
  const newOrder = {
    id: generateOrderNumber(),
    createdAt: new Date().toISOString(),
    status: 'Pending',
    ...orderPayload
  };
  const updated = [newOrder, ...orders];
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  return newOrder;
};

export const updateOrderStatus = (orderId, newStatus) => {
  const orders = getOrders();
  const updated = orders.map((order) =>
    order.id === orderId ? { ...order, status: newStatus } : order
  );
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  return updated;
};

export const savePendingCheckout = (draft) => {
  sessionStorage.setItem(PENDING_CHECKOUT_KEY, JSON.stringify(draft));
};

export const getPendingCheckout = () => {
  try {
    const raw = sessionStorage.getItem(PENDING_CHECKOUT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const clearPendingCheckout = () => {
  sessionStorage.removeItem(PENDING_CHECKOUT_KEY);
};
