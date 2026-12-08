import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert, Server, CheckCircle2, ArrowLeft, Banknote, CreditCard, Smartphone, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { getPendingCheckout, clearPendingCheckout, createOrder } from '../services/orderService';
import { PAYMENT_PROVIDERS, buildOnlinePaymentIntent, resolveDemoPaymentStatus } from '../services/paymentService';

const Payment = () => {
  const navigate = useNavigate();
  const { clearCart, addToast } = useCart();
  const { t, formatPrice } = useLanguage();
  const draft = useMemo(() => getPendingCheckout(), []);

  const [selectedProvider, setSelectedProvider] = useState(draft?.onlineProvider || 'payme');
  const [submitting, setSubmitting] = useState(false);

  const paymentIntent = useMemo(() => {
    if (!draft || draft.paymentMethod !== 'online') return null;
    return buildOnlinePaymentIntent({
      providerId: selectedProvider,
      amountUZS: draft.total,
      customerName: draft.customer.fullName,
      customerPhone: draft.customer.phone
    });
  }, [draft, selectedProvider]);

  if (!draft) {
    return (
      <div className="page-wrapper">
        <section className="section">
          <div className="container" style={{ maxWidth: '580px', textAlign: 'center' }}>
            <div className="card-elevated">
              <h1 style={{ fontSize: '2.1rem', marginBottom: '0.75rem' }}>{t('payment.noSessionTitle')}</h1>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('payment.noSessionDesc')}</p>
              <Link to="/checkout" className="btn btn-primary">{t('payment.goCheckout')}</Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const handleCompleteDemoOrder = () => {
    setSubmitting(true);
    setTimeout(() => {
      const paymentStatus = resolveDemoPaymentStatus(draft.paymentMethod, selectedProvider);
      const created = createOrder({
        ...draft,
        paymentProvider: draft.paymentMethod === 'online' ? selectedProvider : null,
        paymentStatus,
        paymentIntentRef: paymentIntent ? paymentIntent.merchantOrderRef : null
      });
      clearCart();
      clearPendingCheckout();
      addToast(`${created.id}`, 'success', t('orderSuccess.eyebrow'));
      navigate(`/order-success/${created.id}`);
    }, 550);
  };

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('payment.stepEyebrow')}</span>
          <h1>{t('payment.title')}</h1>
          <p>{t('payment.desc')}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-10)' }}>
        <div className="container">
          <div className="two-col-layout">
            <div className="card-elevated">
              {draft.paymentMethod === 'online' ? (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <Smartphone size={22} className="text-gold" />
                      <h2 style={{ fontSize: '1.7rem' }}>{t('payment.onlineHeading')}</h2>
                    </div>
                    <span className="badge badge-warning">{t('payment.sandboxBadge')}</span>
                  </div>

                  <div className="notice-banner" style={{ marginBottom: '1.5rem' }}>
                    <ShieldAlert size={20} />
                    <div>{t('payment.importantNotice')}</div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t('payment.configuredProvider')}</label>
                    <div className="form-row">
                      {Object.values(PAYMENT_PROVIDERS).map((prov) => (
                        <button
                          key={prov.id}
                          type="button"
                          className={`selectable-card ${selectedProvider === prov.id ? 'selected' : ''}`}
                          onClick={() => setSelectedProvider(prov.id)}
                        >
                          <div>
                            <strong style={{ color: 'var(--cream)', display: 'block' }}>{prov.name}</strong>
                            <span className="text-muted" style={{ fontSize: '0.78rem' }}>{prov.mode}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: 'var(--bg-primary-deep)',
                      border: '1px solid var(--border-medium)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1rem 1.15rem',
                      marginBottom: '1.5rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-gold)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.65rem' }}>
                      <Server size={14} />
                      {t('payment.payloadLabel')}
                    </div>
                    <pre style={{ fontSize: '0.78rem', color: 'var(--cream-soft)', overflowX: 'auto', lineHeight: 1.5 }}>
                      {JSON.stringify(paymentIntent, null, 2)}
                    </pre>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    {draft.paymentMethod === 'cash' ? (
                      <Banknote size={24} className="text-gold" />
                    ) : (
                      <CreditCard size={24} className="text-gold" />
                    )}
                    <h2 style={{ fontSize: '1.7rem' }}>
                      {draft.paymentMethod === 'cash' ? t('payment.cashHeading') : t('payment.cardHeading')}
                    </h2>
                  </div>

                  <p className="text-muted" style={{ marginBottom: '1.25rem' }}>
                    {draft.paymentMethod === 'cash' ? t('payment.cashBody') : t('payment.cardBody')}
                  </p>

                  <div className="notice-banner" style={{ marginBottom: '1.5rem' }}>
                    <Lock size={18} />
                    <span>{t('payment.noCardNotice')}</span>
                  </div>
                </>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  style={{ flex: 1 }}
                  disabled={submitting}
                  onClick={handleCompleteDemoOrder}
                >
                  <CheckCircle2 size={18} />
                  {submitting
                    ? t('payment.creating')
                    : draft.paymentMethod === 'online'
                    ? t('payment.placeOnlineDemo')
                    : t('payment.placeDemo')}
                </button>
                <Link to="/checkout" className="btn btn-outline btn-lg">
                  <ArrowLeft size={16} />
                  {t('payment.editDetails')}
                </Link>
              </div>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t('payment.reviewTitle')}</h3>
              <div className="summary-row">
                <span>{t('payment.guest')}</span>
                <strong style={{ color: 'var(--cream)' }}>{draft.customer.fullName}</strong>
              </div>
              <div className="summary-row">
                <span>{t('payment.phone')}</span>
                <span>{draft.customer.phone}</span>
              </div>
              <div className="summary-row">
                <span>{t('payment.fulfillment')}</span>
                <span>{draft.deliveryMethod === 'pickup' ? t('orderSuccess.pickupLabel') : t('orderSuccess.deliveryLabel')}</span>
              </div>
              <div className="summary-row">
                <span>{t('payment.address')}</span>
                <span style={{ textAlign: 'right', maxWidth: '60%' }}>{draft.customer.address}</span>
              </div>

              <div className="divider-gold" style={{ margin: '1rem 0' }} />

              <div className="summary-row">
                <span>{t('cart.subtotal')}</span>
                <span>{formatPrice(draft.subtotal)}</span>
              </div>
              {draft.discountAmount > 0 && (
                <div className="summary-row" style={{ color: 'var(--status-success)' }}>
                  <span>{t('cart.promo')} ({draft.promoCode})</span>
                  <span>-{formatPrice(draft.discountAmount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>{t('checkout.deliveryFee')}</span>
                <span>{draft.deliveryFee === 0 ? t('cart.complimentary') : formatPrice(draft.deliveryFee)}</span>
              </div>
              <div className="summary-row total">
                <span>{t('payment.totalDue')}</span>
                <span style={{ color: 'var(--accent-gold-light)' }}>{formatPrice(draft.total)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Payment;
