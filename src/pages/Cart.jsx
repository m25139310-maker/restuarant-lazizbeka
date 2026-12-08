import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Truck
} from 'lucide-react';
import { useCart, FREE_DELIVERY_THRESHOLD } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import PromoCode from '../components/PromoCode';
import fallbackImg from '../assets/images/interior-lounge.jpg';

const Cart = () => {
  const {
    cartItems,
    itemCount,
    subtotal,
    discountAmount,
    deliveryFee,
    total,
    appliedPromo,
    updateQuantity,
    removeFromCart,
    clearCart
  } = useCart();
  const { t, formatPrice, localizeProduct, localizeCategory } = useLanguage();
  const navigate = useNavigate();

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - (subtotal - discountAmount));

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('cart.pageEyebrow')}</span>
          <h1>{t('cart.pageTitle')}</h1>
          <p>{t('cart.pageDesc')}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-10)' }}>
        <div className="container">
          {cartItems.length === 0 ? (
            <div
              className="card-elevated"
              style={{
                maxWidth: '600px',
                margin: '0 auto',
                textAlign: 'center',
                padding: 'var(--space-16) var(--space-8)'
              }}
            >
              <div
                style={{
                  width: 82,
                  height: 82,
                  borderRadius: '50%',
                  backgroundColor: 'var(--accent-gold-soft)',
                  color: 'var(--accent-gold)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}
              >
                <ShoppingBag size={36} />
              </div>
              <h2 style={{ fontSize: '2.1rem', marginBottom: '0.65rem' }}>
                {t('cart.pageEmptyTitle')}
              </h2>
              <p className="text-muted" style={{ marginBottom: '1.75rem' }}>
                {t('cart.pageEmptyDesc')}
              </p>
              <Link to="/menu" className="btn btn-primary btn-lg">
                {t('cart.continueShopping')}
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <div className="two-col-layout">
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem'
                  }}
                >
                  <h2 style={{ fontSize: '1.65rem' }}>{t('cart.orderItems', { count: itemCount })}</h2>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={clearCart}
                    style={{ color: 'var(--status-danger)' }}
                  >
                    <Trash2 size={15} />
                    {t('cart.clearCart')}
                  </button>
                </div>

                <div className="notice-banner" style={{ marginBottom: '1.25rem', alignItems: 'center' }}>
                  <Truck size={19} />
                  {remainingForFreeDelivery > 0 ? (
                    <span>
                      {t('cart.freeDeliveryBanner', {
                        amount: formatPrice(remainingForFreeDelivery),
                        threshold: formatPrice(FREE_DELIVERY_THRESHOLD)
                      })}
                    </span>
                  ) : (
                    <span style={{ color: 'var(--status-success)' }}>
                      {t('cart.freeDeliveryQualified')}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {cartItems.map((item) => {
                    const localized = localizeProduct(item);
                    const localizedCat = localizeCategory(item.category, item.category);
                    return (
                      <div
                        key={item.id}
                        className="card"
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '1.25rem'
                        }}
                      >
                        <Link to={`/product/${item.id}`} style={{ flexShrink: 0 }}>
                          <img
                            src={item.image || fallbackImg}
                            alt={localized.name}
                            style={{
                              width: 96,
                              height: 96,
                              borderRadius: 'var(--radius-md)',
                              objectFit: 'cover'
                            }}
                            onError={(e) => {
                              e.currentTarget.src = fallbackImg;
                            }}
                          />
                        </Link>

                        <div style={{ flex: 1, minWidth: '180px' }}>
                          <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                            {localizedCat.name}
                          </div>
                          <Link
                            to={`/product/${item.id}`}
                            style={{
                              fontFamily: 'var(--font-display)',
                              fontSize: '1.4rem',
                              fontWeight: 600,
                              display: 'block',
                              marginBottom: '0.25rem'
                            }}
                          >
                            {localized.name}
                          </Link>
                          <div className="text-muted" style={{ fontSize: '0.88rem' }}>
                            {t('cart.unitPrice')} {formatPrice(item.price)}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                          <div className="qty-stepper">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label="Decrease"
                            >
                              <Minus size={14} />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              aria-label="Increase"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          <div style={{ minWidth: '115px', textAlign: 'right', fontWeight: 700, color: 'var(--accent-gold-light)' }}>
                            {formatPrice(item.price * item.quantity)}
                          </div>

                          <button
                            type="button"
                            className="icon-btn"
                            onClick={() => removeFromCart(item.id)}
                            aria-label="Remove"
                            style={{ width: 36, height: 36 }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <Link to="/menu" className="btn btn-outline">
                    <ArrowLeft size={16} />
                    {t('cart.continueShopping')}
                  </Link>
                </div>
              </div>

              <div className="card-elevated" style={{ position: 'sticky', top: 'calc(var(--header-height) + 1.5rem)' }}>
                <h3 style={{ fontSize: '1.65rem', marginBottom: '1rem' }}>{t('cart.orderSummary')}</h3>

                <PromoCode />

                <div className="divider-gold" style={{ margin: '1.25rem 0' }} />

                <div className="summary-row">
                  <span>{t('cart.subtotalItems', { count: itemCount })}</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>

                {appliedPromo && discountAmount > 0 && (
                  <div className="summary-row" style={{ color: 'var(--status-success)' }}>
                    <span>
                      {t('cart.discountLabel', {
                        code: appliedPromo.code,
                        percent: appliedPromo.percent
                      })}
                    </span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="summary-row">
                  <span>{t('cart.estDelivery')}</span>
                  <span>{deliveryFee === 0 ? t('cart.complimentary') : formatPrice(deliveryFee)}</span>
                </div>

                <div className="summary-row total">
                  <span>{t('cart.finalTotal')}</span>
                  <span style={{ color: 'var(--accent-gold-light)' }}>{formatPrice(total)}</span>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg btn-block"
                  style={{ marginTop: '1.25rem' }}
                  onClick={() => navigate('/checkout')}
                >
                  {t('cart.proceedCheckout')}
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cart;
