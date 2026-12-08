import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Receipt, ArrowRight, Clock, MapPin } from 'lucide-react';
import { getOrderById } from '../services/orderService';
import { useLanguage } from '../context/LanguageContext';

const OrderSuccess = () => {
  const { orderId } = useParams();
  const { t, formatPrice, localizeProduct } = useLanguage();
  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="page-wrapper">
        <section className="section">
          <div className="container" style={{ maxWidth: '580px', textAlign: 'center' }}>
            <div className="card-elevated">
              <h1 style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>{t('orderSuccess.notFoundTitle')}</h1>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
                {t('orderSuccess.notFoundDesc', { id: orderId })}
              </p>
              <Link to="/order-history" className="btn btn-primary">{t('orderSuccess.viewHistory')}</Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          <div className="card-elevated" style={{ textAlign: 'center' }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                backgroundColor: 'var(--status-success-bg)',
                border: '1px solid rgba(95, 168, 118, 0.45)',
                color: 'var(--status-success)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}
            >
              <CheckCircle2 size={42} />
            </div>

            <span className="eyebrow eyebrow-centered">{t('orderSuccess.eyebrow')}</span>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.85rem)', marginBottom: '0.5rem' }}>
              {t('orderSuccess.thankYou', { name: order.customer.fullName })}
            </h1>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('orderSuccess.subtitle')}</p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.65rem 1.4rem',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--bg-primary-deep)',
                border: '1px solid var(--accent-gold)',
                marginBottom: '2rem'
              }}
            >
              <Receipt size={17} className="text-gold" />
              <span className="text-muted" style={{ fontSize: '0.85rem' }}>{t('orderSuccess.orderNumber')}</span>
              <strong style={{ color: 'var(--accent-gold-light)', fontFamily: 'monospace', fontSize: '1.05rem' }}>
                {order.id}
              </strong>
            </div>

            <div className="card" style={{ textAlign: 'left', backgroundColor: 'var(--bg-primary-deep)', marginBottom: '1.5rem' }}>
              <div className="form-row" style={{ marginBottom: '1rem' }}>
                <div>
                  <div className="form-label" style={{ marginBottom: '0.3rem' }}>
                    <MapPin size={12} style={{ display: 'inline', marginRight: 4 }} />
                    {t('orderSuccess.fulfillment')}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--cream)' }}>
                    {order.deliveryMethod === 'pickup' ? t('orderSuccess.pickupLabel') : t('orderSuccess.deliveryLabel')}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.84rem' }}>{order.customer.address}</div>
                </div>
                <div>
                  <div className="form-label" style={{ marginBottom: '0.3rem' }}>
                    <Clock size={12} style={{ display: 'inline', marginRight: 4 }} />
                    {t('orderSuccess.paymentArrangement')}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'var(--accent-gold-light)' }}>{order.paymentStatus}</div>
                  {order.paymentIntentRef && (
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>Ref: {order.paymentIntentRef}</div>
                  )}
                </div>
              </div>

              <div className="divider-gold" style={{ margin: '1rem 0' }} />

              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{t('orderSuccess.orderedItems')}</h3>
              {order.items.map((item) => {
                const loc = localizeProduct(item);
                return (
                  <div key={item.id} className="summary-row">
                    <span style={{ color: 'var(--cream)' }}>
                      {loc.name} <span className="text-muted">&times; {item.quantity}</span>
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                );
              })}

              <div className="divider-gold" style={{ margin: '0.85rem 0' }} />

              <div className="summary-row">
                <span>{t('cart.subtotal')}</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="summary-row" style={{ color: 'var(--status-success)' }}>
                  <span>{t('orderSuccess.promoDiscount', { code: order.promoCode })}</span>
                  <span>-{formatPrice(order.discountAmount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>{t('checkout.deliveryFee')}</span>
                <span>{order.deliveryFee === 0 ? t('cart.complimentary') : formatPrice(order.deliveryFee)}</span>
              </div>
              <div className="summary-row total">
                <span>{t('cart.total')}</span>
                <span style={{ color: 'var(--accent-gold-light)' }}>{formatPrice(order.total)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
              <Link to="/order-history" className="btn btn-primary">
                {t('orderSuccess.viewHistory')}
                <ArrowRight size={16} />
              </Link>
              <Link to="/menu" className="btn btn-outline">{t('orderSuccess.continueMenu')}</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrderSuccess;
