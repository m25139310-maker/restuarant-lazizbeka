import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogIn, Sparkles, Info, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const Login = () => {
  const { login, loginAsDemoGuest } = useAuth();
  const { addToast } = useCart();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/account';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError(t('auth.passwordPh'));
      return;
    }
    const res = login(email, password);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    addToast(t('auth.welcomeUser', { name: res.user.fullName }), 'success', t('auth.signIn'));
    navigate(redirectTo);
  };

  const handleDemoLogin = () => {
    const res = loginAsDemoGuest();
    addToast(t('auth.welcomeUser', { name: res.user.fullName }), 'success', t('auth.signIn'));
    navigate(redirectTo);
  };

  return (
    <div className="page-wrapper">
      <section className="section">
        <div className="container" style={{ maxWidth: '500px' }}>
          <div className="card-elevated">
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <span className="eyebrow eyebrow-centered">{t('auth.portalEyebrow')}</span>
              <h1 style={{ fontSize: '2.35rem', marginBottom: '0.4rem' }}>{t('auth.signIn')}</h1>
              <p className="text-muted" style={{ fontSize: '0.92rem' }}>{t('auth.signInSub')}</p>
            </div>

            <div className="notice-banner" style={{ marginBottom: '1.5rem' }}>
              <Info size={18} />
              <div style={{ fontSize: '0.82rem' }}>{t('auth.demoAuthNotice')}</div>
            </div>

            {error && (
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
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">{t('auth.email')}</label>
                <input
                  id="login-email"
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="guest@aromaroyale.example"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="login-password">{t('auth.password')}</label>
                <input
                  id="login-password"
                  type="password"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('auth.passwordPh')}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-block">
                <LogIn size={17} />
                {t('auth.signIn')}
              </button>
            </form>

            <div className="divider-gold" style={{ margin: '1.5rem 0' }} />

            <button type="button" className="btn btn-outline btn-block" onClick={handleDemoLogin}>
              <Sparkles size={16} />
              {t('auth.oneClickDemo')}
            </button>

            <p className="text-muted" style={{ textAlign: 'center', fontSize: '0.88rem', marginTop: '1.5rem' }}>
              {t('auth.newHere')}{' '}
              <Link to="/register" style={{ color: 'var(--accent-gold-light)', fontWeight: 600 }}>
                {t('auth.createDemoAccount')} <ArrowRight size={13} style={{ display: 'inline' }} />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
