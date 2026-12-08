import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { loadProducts, saveProducts, resetProductsToDefault } from '../data/products';
import { useLanguage } from './LanguageContext';

const CART_STORAGE_KEY = 'aroma_royale_cart_v1';
const PROMO_STORAGE_KEY = 'aroma_royale_promo_v1';

export const PROMO_CODES = {
  WELCOME10: { code: 'WELCOME10', percent: 10, label: '10% Welcome Discount' },
  AROMA15: { code: 'AROMA15', percent: 15, label: '15% Aroma Signature Discount' }
};

export const FREE_DELIVERY_THRESHOLD = 250000;
export const STANDARD_DELIVERY_FEE = 25000;

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { t, localizeProduct } = useLanguage();
  const [products, setProducts] = useState(() => loadProducts());

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.warn('Error loading cart:', err);
    }
    return [];
  });

  const [appliedPromo, setAppliedPromo] = useState(() => {
    try {
      const saved = localStorage.getItem(PROMO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && PROMO_CODES[parsed.code]) return PROMO_CODES[parsed.code];
      }
    } catch {
      return null;
    }
    return null;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (appliedPromo) {
      localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(appliedPromo));
    } else {
      localStorage.removeItem(PROMO_STORAGE_KEY);
    }
  }, [appliedPromo]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'success', title = '') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type, title }]);
      setTimeout(() => {
        removeToast(id);
      }, 3600);
    },
    [removeToast]
  );

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      const qty = Math.max(1, Number(quantity) || 1);
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category,
            image: product.image,
            quantity: qty
          }
        ];
      });
      const localized = localizeProduct(product);
      addToast(
        t('toast.addedMsg', { name: localized.name }),
        'success',
        t('toast.addedTitle')
      );
    },
    [addToast, localizeProduct, t]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setCartItems((prev) => {
        const target = prev.find((item) => item.id === productId);
        if (target) {
          const localized = localizeProduct(target);
          addToast(
            t('toast.removedMsg', { name: localized.name }),
            'info',
            t('toast.removedTitle')
          );
        }
        return prev.filter((item) => item.id !== productId);
      });
    },
    [addToast, localizeProduct, t]
  );

  const updateQuantity = useCallback((productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedPromo(null);
  }, []);

  const applyPromoCode = useCallback(
    (rawCode) => {
      const normalized = (rawCode || '').trim().toUpperCase();
      if (!normalized) {
        return { ok: false, message: t('promo.emptyErr') };
      }
      const match = PROMO_CODES[normalized];
      if (!match) {
        addToast(
          t('toast.promoInvalidMsg', { code: normalized }),
          'error',
          t('toast.promoInvalidTitle')
        );
        return {
          ok: false,
          message: t('promo.invalidErr')
        };
      }
      setAppliedPromo(match);
      addToast(
        t('toast.promoAppliedMsg', { code: match.code, percent: match.percent }),
        'success',
        t('toast.promoAppliedTitle')
      );
      return {
        ok: true,
        message: t('promo.appliedMsg', { code: match.code, percent: match.percent })
      };
    },
    [addToast, t]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
    addToast(t('toast.promoRemoved'), 'info');
  }, [addToast, t]);

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo || subtotal === 0) return 0;
    return Math.round((subtotal * appliedPromo.percent) / 100);
  }, [appliedPromo, subtotal]);

  const calculateTotals = useCallback(
    (deliveryMethod = 'delivery') => {
      const discountedSubtotal = Math.max(0, subtotal - discountAmount);
      const deliveryFee =
        subtotal === 0 || deliveryMethod === 'pickup' || discountedSubtotal >= FREE_DELIVERY_THRESHOLD
          ? 0
          : STANDARD_DELIVERY_FEE;
      const total = discountedSubtotal + deliveryFee;
      return {
        subtotal,
        discountAmount,
        deliveryFee,
        total
      };
    },
    [subtotal, discountAmount]
  );

  const defaultTotals = useMemo(() => calculateTotals('delivery'), [calculateTotals]);

  // Product Catalog Management (Admin Dashboard Demo CRUD)
  const addProduct = useCallback(
    (productData) => {
      const newProduct = {
        ...productData,
        id: `custom-${Date.now().toString(36)}`,
        rating: Number(productData.rating) || 4.8,
        popularity: Number(productData.popularity) || 88,
        ingredients: Array.isArray(productData.ingredients)
          ? productData.ingredients
          : ['Chef seasonal selection']
      };
      setProducts((prev) => {
        const updated = [newProduct, ...prev];
        saveProducts(updated);
        return updated;
      });
      addToast(`"${newProduct.name}" added to menu catalog.`, 'success', 'Menu Updated');
      return newProduct;
    },
    [addToast]
  );

  const updateProduct = useCallback(
    (productId, updates) => {
      setProducts((prev) => {
        const updated = prev.map((p) => (p.id === productId ? { ...p, ...updates } : p));
        saveProducts(updated);
        return updated;
      });
      addToast('Product details updated successfully.', 'success', 'Menu Updated');
    },
    [addToast]
  );

  const deleteProduct = useCallback(
    (productId) => {
      setProducts((prev) => {
        const updated = prev.filter((p) => p.id !== productId);
        saveProducts(updated);
        return updated;
      });
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
      addToast('Product deleted from menu catalog.', 'info', 'Menu Updated');
    },
    [addToast]
  );

  const resetProducts = useCallback(() => {
    const defaults = resetProductsToDefault();
    setProducts(defaults);
    addToast('Menu catalog restored to default 56 items.', 'info', 'Demo Reset');
  }, [addToast]);

  const value = {
    products,
    cartItems,
    itemCount,
    subtotal,
    discountAmount,
    deliveryFee: defaultTotals.deliveryFee,
    total: defaultTotals.total,
    appliedPromo,
    isCartOpen,
    toasts,
    openCart,
    closeCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyPromoCode,
    removePromoCode,
    calculateTotals,
    addToast,
    removeToast,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
