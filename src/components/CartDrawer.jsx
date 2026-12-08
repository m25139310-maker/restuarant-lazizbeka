import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart, FREE_DELIVERY_THRESHOLD } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import fallbackImg from '../assets/images/interior-lounge.jpg';

const CartDrawer = () => {
  const {
    cartItems,
    itemCount,
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    appliedPromo,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart
  } = useCart();
  const { t, formatPrice, localizeProduct } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, closeCart]);

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - (subtotal - discountAmount));

  return (
    <>
      <div
        className={`drawer-backdrop ${isCartOpen ? 'open' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={`cart-drawer ${isCartOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="Shopping Cart Drawer"
        aria-modal="true"
      >
        <div className="cart-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <ShoppingBag size={20} style={{ color: 'var(--accent-gold)' }} />
            <h3 style={{ fontSize: '1.4rem' }}>{t('cart.drawerTitle', { count: itemCount })}</h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={closeCart}
            aria-label="Close shopping cart"
          >
            <X size={18} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
              textAlign: 'center',
              gap: '1rem'
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: '50%',
                backgroundColor: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-gold)'
              }}
            >
              <ShoppingBag size={28} />
            </div>
            <h4 style={{ fontSize: '1.4rem' }}>{t('cart.emptyTitle')}</h4>
            <p className="text-muted" style={{ fontSize: '0.9rem', maxWidth: '280px' }}>
              {t('cart.emptyDesc')}
            </p>
            <Link
              to="/menu"
              className="btn btn-primary"
              onClick={closeCart}
              style={{ marginTop: '0.5rem' }}
            >
              {t('home.exploreMenu')}
            </Link>
          </div>
        ) : (
          <>
            {remainingForFreeDelivery > 0 ? (
              <div
                style={{
                  padding: '0.7rem 1.5rem',
                  backgroundColor: 'var(--accent-gold-soft)',
                  borderBottom: '1px solid var(--accent-gold-border)',
                  fontSize: '0.8rem',
                  color: 'var(--cream-soft)'
                }}
              >
                {t('cart.freeDeliveryPrompt', { amount: formatPrice(remainingForFreeDelivery) })}
              </div>
            ) : (
              <div
                style={{
                  padding: '0.7rem 1.5rem',
                  backgroundColor: 'var(--status-success-bg)',
                  borderBottom: '1px solid rgba(95, 168, 118, 0.3)',
                  fontSize: '0.8rem',
                  color: 'var(--status-success)'
                }}
              >
                {t('cart.freeDeliveryUnlocked')}
              </div>
            )}

            <div className="cart-drawer-items">
              {cartItems.map((item) => {
                const localized = localizeProduct(item);
                return (
                  <div key={item.id} className="cart-drawer-item">
                    <img
                      src={item.image || fallbackImg}
                      alt={localized.name}
                      onError={(e) => {
                        e.currentTarget.src = fallbackImg;
                      }}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                        <Link
                          to={`/product/${item.id}`}
                          onClick={closeCart}
                          style={{ fontWeight: 600, fontSize: '0.94rem', color: 'var(--cream)' }}
                        >
                          {localized.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${localized.name}`}
                          style={{ color: 'var(--text-subtle)' }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div style={{ color: 'var(--accent-gold-light)', fontSize: '0.88rem', fontWeight: 600 }}>
                        {formatPrice(item.price * item.quantity)}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div className="qty-stepper">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <span className="text-muted" style={{ fontSize: '0.78rem' }}>
                          {formatPrice(item.price)} / {t('cart.each')}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cart-drawer-footer">
              <div className="summary-row">
                <span>{t('cart.subtotal')}</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {appliedPromo && discountAmount > 0 && (
                <div className="summary-row" style={{ color: 'var(--status-success)' }}>
                  <span>{t('cart.promo')} ({appliedPromo.code})</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>{t('cart.estDelivery')}</span>
                <span>{deliveryFee === 0 ? t('cart.free') : formatPrice(deliveryFee)}</span>
              </div>
              <div className="summary-row total">
                <span>{t('cart.total')}</span>
                <span style={{ color: 'var(--accent-gold-light)' }}>{formatPrice(total)}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => {
                    closeCart();
                    navigate('/checkout');
                  }}
                >
                  {t('cart.proceedCheckout')}
                  <ArrowRight size={16} />
                </button>
                <Link
                  to="/cart"
                  className="btn btn-secondary btn-block btn-sm"
                  onClick={closeCart}
                >
                  {t('cart.viewFullCart')}
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
