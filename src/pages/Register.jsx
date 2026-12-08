import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const Register = () => {
  const { register } = useAuth();
  const { addToast } = useCart();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) next.fullName = t('checkout.errName');
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t('home.newsletterPlaceholder');
    if (form.phone.replace(/[^\d+]/g, '').length < 9) next.phone = t('checkout.errPhone');
    if (!form.password || form.password.length < 6) next.password = 'Min. 6';
    if (form.password !== form.confirmPassword) next.confirmPassword = 'Mismatch';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    const res = register({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      password: form.password
    });

    if (!res.ok) {
      setServerError(res.message);
      return;
    }

    addToast(t('auth.welcomeUser', { name: res.user.fullName }), 'success', t('auth.createAccount'));
    navigate('/account');
  };

  return (
    <div className="page-wrapper">
      <section className="section">
        <div className="container" style={{ maxWidth: '540px' }}>
          <div className="card-elevated">
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <span className="eyebrow eyebrow-centered">{t('auth.joinEyebrow')}</span>
              <h1 style={{ fontSize: '2.35rem', marginBottom: '0.4rem' }}>{t('auth.createAccount')}</h1>
              <p className="text-muted" style={{ fontSize: '0.92rem' }}>{t('auth.registerSub')}</p>
            </div>

            <div className="notice-banner" style={{ marginBottom: '1.5rem' }}>
              <Info size={18} />
              <div style={{ fontSize: '0.82rem' }}>{t('auth.demoRegNotice')}</div>
            </div>

            {serverError && (
              <div
                style={{
                  padding: '0.8rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--status-danger-bg)',
                  border: '1px solid rgba(212, 106, 106, 0.4)',
                  color: 'var(--status-danger)',
                  fontSize: '0.85rem',
                  marginBottom: '1.25rem'
                }}
              >
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">{t('checkout.fullName')}</label>
                <input
                  id="reg-name"
                  type="text"
                  className={`form-input ${errors.fullName ? 'has-error' : ''}`}
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-email">{t('contact.email')}</label>
                  <input
                    id="reg-email"
                    type="email"
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-phone">{t('checkout.phone')}</label>
                  <input
                    id="reg-phone"
                    type="tel"
                    className={`form-input ${errors.phone ? 'has-error' : ''}`}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+998 90 123 45 67"
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-pass">{t('auth.password')} *</label>
                  <input
                    id="reg-pass"
                    type="password"
                    className={`form-input ${errors.password ? 'has-error' : ''}`}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  {errors.password && <span className="form-error">{errors.password}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-pass2">{t('auth.confirmPassword')}</label>
                  <input
                    id="reg-pass2"
                    type="password"
                    className={`form-input ${errors.confirmPassword ? 'has-error' : ''}`}
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  />
                  {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                <UserPlus size={17} />
                {t('auth.registerBtn')}
              </button>
            </form>

            <p className="text-muted" style={{ textAlign: 'center', fontSize: '0.88rem', marginTop: '1.5rem' }}>
              {t('auth.alreadyHave')}{' '}
              <Link to="/login" style={{ color: 'var(--accent-gold-light)', fontWeight: 600 }}>
                {t('auth.signIn')}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Register;
