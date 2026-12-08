import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Truck,
  Store,
  Banknote,
  CreditCard,
  Smartphone,
  ShieldCheck,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { savePendingCheckout } from '../services/orderService';
import PromoCode from '../components/PromoCode';

const Checkout = () => {
  const { cartItems, appliedPromo, calculateTotals, addToast } = useCart();
  const { user } = useAuth();
  const { t, formatPrice, localizeProduct } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    address: user?.address || '',
    instructions: '',
    deliveryMethod: 'delivery',
    paymentMethod: 'cash',
    onlineProvider: 'payme'
  });

  const [errors, setErrors] = useState({});
  const totals = calculateTotals(form.deliveryMethod);

  if (cartItems.length === 0) {
    return (
      <div className="page-wrapper">
        <section className="section">
          <div className="container" style={{ maxWidth: '560px', textAlign: 'center' }}>
            <div className="card-elevated">
              <h1 style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>{t('checkout.emptyTitle')}</h1>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('checkout.emptyDesc')}</p>
              <Link to="/menu" className="btn btn-primary">{t('home.exploreMenu')}</Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) next.fullName = t('checkout.errName');
    const digits = form.phone.replace(/[^\d+]/g, '');
    if (digits.length < 9) next.phone = t('checkout.errPhone');
    if (form.deliveryMethod === 'delivery' && (!form.address.trim() || form.address.trim().length < 6)) {
      next.address = t('checkout.errAddress');
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleContinueToPayment = (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast(t('checkout.errName'), 'error');
      return;
    }

    const draft = {
      userId: user?.id || 'guest',
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        address:
          form.deliveryMethod === 'pickup'
            ? t('checkout.pickupTitle')
            : form.address.trim(),
        instructions: form.instructions.trim()
      },
      deliveryMethod: form.deliveryMethod,
      paymentMethod: form.paymentMethod,
      onlineProvider: form.paymentMethod === 'online' ? form.onlineProvider : null,
      items: cartItems,
      promoCode: appliedPromo ? appliedPromo.code : null,
      ...totals
    };

    savePendingCheckout(draft);
    navigate('/payment');
  };

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('checkout.stepEyebrow')}</span>
          <h1>{t('checkout.title')}</h1>
          <p>{t('checkout.desc')}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-10)' }}>
        <div className="container">
          <form onSubmit={handleContinueToPayment} className="two-col-layout" noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card-elevated">
                <h2 style={{ fontSize: '1.6rem', marginBottom: '1.1rem' }}>{t('checkout.s1Title')}</h2>
                <div className="form-row">
                  <button
                    type="button"
                    className={`selectable-card ${form.deliveryMethod === 'delivery' ? 'selected' : ''}`}
                    onClick={() => updateField('deliveryMethod', 'delivery')}
                  >
                    <Truck size={20} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--cream)' }}>{t('checkout.deliveryTitle')}</strong>
                      <span className="text-muted" style={{ fontSize: '0.8rem' }}>{t('checkout.deliverySub')}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`selectable-card ${form.deliveryMethod === 'pickup' ? 'selected' : ''}`}
                    onClick={() => updateField('deliveryMethod', 'pickup')}
                  >
                    <Store size={20} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--cream)' }}>{t('checkout.pickupTitle')}</strong>
                      <span className="text-muted" style={{ fontSize: '0.8rem' }}>{t('checkout.pickupSub')}</span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="card-elevated">
                <h2 style={{ fontSize: '1.6rem', marginBottom: '1.1rem' }}>{t('checkout.s2Title')}</h2>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-name">{t('checkout.fullName')}</label>
                    <input
                      id="chk-name"
                      type="text"
                      className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder={t('checkout.fullNamePh')}
                    />
                    {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-phone">{t('checkout.phone')}</label>
                    <input
                      id="chk-phone"
                      type="tel"
                      className={`form-input ${errors.phone ? 'has-error' : ''}`}
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+998 90 123 45 67"
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                </div>

                {form.deliveryMethod === 'delivery' && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="chk-address">{t('checkout.address')}</label>
                    <input
                      id="chk-address"
                      type="text"
                      className={`form-input ${errors.address ? 'has-error' : ''}`}
                      value={form.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      placeholder={t('checkout.addressPh')}
                    />
                    {errors.address && <span className="form-error">{errors.address}</span>}
                  </div>
                )}

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label" htmlFor="chk-notes">{t('checkout.instructions')}</label>
                  <textarea
                    id="chk-notes"
                    rows={3}
                    className="form-textarea"
                    value={form.instructions}
                    onChange={(e) => updateField('instructions', e.target.value)}
                    placeholder={t('checkout.instructionsPh')}
                  />
                </div>
              </div>

              <div className="card-elevated">
                <h2 style={{ fontSize: '1.6rem', marginBottom: '1.1rem' }}>{t('checkout.s3Title')}</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <button
                    type="button"
                    className={`selectable-card ${form.paymentMethod === 'cash' ? 'selected' : ''}`}
                    onClick={() => updateField('paymentMethod', 'cash')}
                  >
                    <Banknote size={20} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--cream)' }}>{t('checkout.cashTitle')}</strong>
                      <span className="text-muted" style={{ fontSize: '0.82rem' }}>{t('checkout.cashSub')}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`selectable-card ${form.paymentMethod === 'card_terminal' ? 'selected' : ''}`}
                    onClick={() => updateField('paymentMethod', 'card_terminal')}
                  >
                    <CreditCard size={20} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--cream)' }}>{t('checkout.cardTitle')}</strong>
                      <span className="text-muted" style={{ fontSize: '0.82rem' }}>{t('checkout.cardSub')}</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    className={`selectable-card ${form.paymentMethod === 'online' ? 'selected' : ''}`}
                    onClick={() => updateField('paymentMethod', 'online')}
                  >
                    <Smartphone size={20} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ display: 'block', color: 'var(--cream)' }}>{t('checkout.onlineTitle')}</strong>
                      <span className="text-muted" style={{ fontSize: '0.82rem' }}>{t('checkout.onlineSub')}</span>
                    </div>
                  </button>
                </div>

                {form.paymentMethod === 'online' && (
                  <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                    <label className="form-label" style={{ display: 'block', marginBottom: '0.6rem' }}>
                      {t('checkout.selectGateway')}
                    </label>
                    <div className="form-row">
                      <button
                        type="button"
                        className={`selectable-card ${form.onlineProvider === 'payme' ? 'selected' : ''}`}
                        onClick={() => updateField('onlineProvider', 'payme')}
                      >
                        <div>
                          <strong style={{ color: 'var(--cream)' }}>Payme Business</strong>
                          <div className="text-muted" style={{ fontSize: '0.78rem' }}>JSON-RPC Test Mode</div>
                        </div>
                      </button>
                      <button
                        type="button"
                        className={`selectable-card ${form.onlineProvider === 'click' ? 'selected' : ''}`}
                        onClick={() => updateField('onlineProvider', 'click')}
                      >
                        <div>
                          <strong style={{ color: 'var(--cream)' }}>Click Evolution</strong>
                          <div className="text-muted" style={{ fontSize: '0.78rem' }}>Prepare/Complete Test Mode</div>
                        </div>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <Link to="/cart" className="btn btn-ghost">
                  <ArrowLeft size={16} />
                  {t('checkout.returnCart')}
                </Link>
              </div>
            </div>

            <div className="card-elevated" style={{ position: 'sticky', top: 'calc(var(--header-height) + 1.5rem)' }}>
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>{t('cart.orderSummary')}</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '280px', overflowY: 'auto', paddingRight: '4px' }}>
                {cartItems.map((item) => {
                  const localized = localizeProduct(item);
                  return (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                        fontSize: '0.88rem'
                      }}
                    >
                      <div>
                        <span style={{ color: 'var(--cream)', fontWeight: 500 }}>{localized.name}</span>
                        <span className="text-muted" style={{ marginLeft: '0.45rem' }}>&times; {item.quantity}</span>
                      </div>
                      <span style={{ color: 'var(--accent-gold-light)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <PromoCode />

              <div className="divider-gold" style={{ margin: '1rem 0' }} />

              <div className="summary-row">
                <span>{t('cart.subtotal')}</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              {appliedPromo && totals.discountAmount > 0 && (
                <div className="summary-row" style={{ color: 'var(--status-success)' }}>
                  <span>{t('cart.promo')} ({appliedPromo.code})</span>
                  <span>-{formatPrice(totals.discountAmount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>{form.deliveryMethod === 'pickup' ? t('checkout.cafePickup') : t('checkout.deliveryFee')}</span>
                <span>{totals.deliveryFee === 0 ? t('cart.complimentary') : formatPrice(totals.deliveryFee)}</span>
              </div>
              <div className="summary-row total">
                <span>{t('cart.finalTotal')}</span>
                <span style={{ color: 'var(--accent-gold-light)' }}>{formatPrice(totals.total)}</span>
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block" style={{ marginTop: '1.25rem' }}>
                {t('checkout.continuePayment')}
                <ArrowRight size={18} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                <ShieldCheck size={15} className="text-gold" />
                <span>{t('checkout.demoDisclaimer')}</span>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Checkout;
