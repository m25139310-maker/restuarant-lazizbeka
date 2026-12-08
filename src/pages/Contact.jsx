import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, CheckCircle2, Map } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const Contact = () => {
  const { addToast } = useCart();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t('checkout.errName');
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = t('home.newsletterPlaceholder');
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = t('contact.messagePh');
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const saved = JSON.parse(localStorage.getItem('aroma_royale_inquiries_v1') || '[]');
      saved.unshift({ ...form, id: `MSG-${Date.now()}`, createdAt: new Date().toISOString() });
      localStorage.setItem('aroma_royale_inquiries_v1', JSON.stringify(saved));
    } catch {
      // ignore
    }
    setSubmitted(true);
    addToast(t('contact.sentDesc'), 'success', t('contact.sentTitle'));
  };

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('contact.eyebrow')}</span>
          <h1>{t('contact.title')}</h1>
          <p>{t('contact.desc')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="two-col-layout">
            <div className="card-elevated">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      backgroundColor: 'var(--status-success-bg)',
                      color: 'var(--status-success)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem'
                    }}
                  >
                    <CheckCircle2 size={34} />
                  </div>
                  <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{t('contact.sentTitle')}</h2>
                  <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('contact.sentDesc')}</p>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
                    }}
                  >
                    {t('contact.sendAnother')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <span className="eyebrow">{t('contact.formEyebrow')}</span>
                  <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{t('contact.formTitle')}</h2>
                  <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.92rem' }}>
                    {t('contact.formSub')}
                  </p>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-name">{t('contact.fullName')}</label>
                      <input
                        id="c-name"
                        type="text"
                        className={`form-input ${errors.name ? 'has-error' : ''}`}
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          setErrors({ ...errors, name: '' });
                        }}
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="c-email">{t('contact.email')}</label>
                      <input
                        id="c-email"
                        type="email"
                        className={`form-input ${errors.email ? 'has-error' : ''}`}
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          setErrors({ ...errors, email: '' });
                        }}
                        placeholder="you@example.com"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-phone">{t('contact.phoneOpt')}</label>
                      <input
                        id="c-phone"
                        type="tel"
                        className="form-input"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+998 (XX) XXX-XX-XX"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="c-subject">{t('contact.inquiryType')}</label>
                      <select
                        id="c-subject"
                        className="form-select"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      >
                        <option>General Inquiry</option>
                        <option>VIP Salon</option>
                        <option>Custom Cake</option>
                        <option>Catering</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="c-message">{t('contact.message')}</label>
                    <textarea
                      id="c-message"
                      rows={5}
                      className={`form-textarea ${errors.message ? 'has-error' : ''}`}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        setErrors({ ...errors, message: '' });
                      }}
                      placeholder={t('contact.messagePh')}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg btn-block">
                    <Send size={17} />
                    {t('contact.sendBtn')}
                  </button>
                </form>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="card">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.1rem' }}>{t('contact.infoTitle')}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <div className="feature-icon" style={{ width: 42, height: 42, marginBottom: 0, flexShrink: 0 }}>
                      <MapPin size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {t('contact.addressLabel')}
                      </div>
                      <div style={{ color: 'var(--cream)', fontSize: '0.94rem' }}>{t('contact.addressVal')}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <div className="feature-icon" style={{ width: 42, height: 42, marginBottom: 0, flexShrink: 0 }}>
                      <Phone size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {t('contact.phoneLabel')}
                      </div>
                      <div style={{ color: 'var(--cream)', fontSize: '0.94rem' }}>+998 (XX) XXX-XX-XX</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <div className="feature-icon" style={{ width: 42, height: 42, marginBottom: 0, flexShrink: 0 }}>
                      <Mail size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {t('contact.emailLabel')}
                      </div>
                      <div style={{ color: 'var(--cream)', fontSize: '0.94rem' }}>concierge@aromaroyale.example</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <div className="feature-icon" style={{ width: 42, height: 42, marginBottom: 0, flexShrink: 0 }}>
                      <Clock size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {t('contact.hoursLabel')}
                      </div>
                      <div style={{ color: 'var(--cream)', fontSize: '0.92rem' }}>
                        {t('contact.hoursVal1')}<br />
                        {t('contact.hoursVal2')}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="divider-gold" style={{ margin: '1.25rem 0' }} />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="text-muted" style={{ fontSize: '0.86rem' }}>{t('contact.followUs')}</span>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <a href="#ig" onClick={(e) => e.preventDefault()} className="icon-btn" aria-label="Instagram"><Instagram size={16} /></a>
                    <a href="#fb" onClick={(e) => e.preventDefault()} className="icon-btn" aria-label="Facebook"><Facebook size={16} /></a>
                    <a href="#tg" onClick={(e) => e.preventDefault()} className="icon-btn" aria-label="Telegram"><Send size={16} /></a>
                  </div>
                </div>
              </div>

              <div
                className="card"
                style={{
                  minHeight: '240px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  background: 'radial-gradient(circle at center, rgba(196, 154, 98, 0.14), rgba(26, 16, 12, 0.92))',
                  borderColor: 'var(--accent-gold-border)'
                }}
              >
                <div className="feature-icon" style={{ marginBottom: '0.85rem' }}><Map size={24} /></div>
                <h4 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>{t('contact.mapTitle')}</h4>
                <p className="text-muted" style={{ fontSize: '0.84rem', maxWidth: '320px' }}>{t('contact.mapDesc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
