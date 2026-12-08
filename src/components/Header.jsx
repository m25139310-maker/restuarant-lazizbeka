import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  User,
  Menu,
  X,
  CalendarDays,
  ChevronRight,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage, LANGUAGES } from '../context/LanguageContext';
import brandCrest from '../assets/icons/brand-crest.svg';

const Header = () => {
  const { itemCount, openCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.menu'), to: '/menu' },
    { label: t('nav.reservations'), to: '/reservation' },
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.contact'), to: '/contact' },
    { label: t('nav.admin'), to: '/admin' }
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              type="button"
              className="icon-btn mobile-menu-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>

            <Link to="/" className="brand-logo" aria-label="AROMA ROYALE Home">
              <img src={brandCrest} alt="AROMA ROYALE Crest" />
              <div className="brand-logo-text">
                <span className="brand-logo-name">AROMA ROYALE</span>
                <span className="brand-logo-sub">{t('brandSub')}</span>
              </div>
            </Link>
          </div>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            {/* UZ | RU | EN Switcher */}
            <div className="lang-switcher" role="group" aria-label="Language switcher">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`lang-btn ${language === lang.code ? 'active' : ''}`}
                  onClick={() => setLanguage(lang.code)}
                  title={lang.fullName}
                  aria-pressed={language === lang.code}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <Link
              to="/reservation"
              className="btn btn-outline btn-sm header-reserve-btn"
            >
              <CalendarDays size={15} />
              {t('nav.reserveBtn')}
            </Link>

            <Link
              to={isAuthenticated ? '/account' : '/login'}
              className="icon-btn"
              title={isAuthenticated ? `${user.fullName} — ${t('nav.account')}` : t('nav.signInRegister')}
              aria-label={isAuthenticated ? t('nav.account') : t('nav.signInRegister')}
            >
              <User size={19} />
            </Link>

            <button
              type="button"
              className="icon-btn"
              onClick={openCart}
              aria-label={`${t('nav.cart')} (${itemCount})`}
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && <span className="cart-badge-count">{itemCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`mobile-nav-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`mobile-nav-drawer ${mobileOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
            <img src={brandCrest} alt="AROMA ROYALE" style={{ width: 34, height: 34 }} />
            <span className="brand-logo-name" style={{ fontSize: '1.2rem' }}>
              AROMA ROYALE
            </span>
          </Link>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={19} />
          </button>
        </div>

        {/* Language selector inside Mobile Drawer */}
        <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0.9rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <Globe size={15} className="text-gold" />
            Til / Язык
          </span>
          <div className="lang-switcher">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                className={`lang-btn ${language === lang.code ? 'active' : ''}`}
                onClick={() => setLanguage(lang.code)}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <nav className="mobile-nav-list">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
            >
              <span>{item.label}</span>
              <ChevronRight size={16} />
            </NavLink>
          ))}
          <NavLink
            to="/cart"
            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          >
            <span>{t('nav.cart')} ({itemCount})</span>
            <ChevronRight size={16} />
          </NavLink>
          <NavLink
            to="/order-history"
            className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          >
            <span>{t('nav.orderHistory')}</span>
            <ChevronRight size={16} />
          </NavLink>
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Link to={isAuthenticated ? '/account' : '/login'} className="btn btn-primary btn-block">
            <User size={16} />
            {isAuthenticated ? `${t('nav.account')} (${user.fullName.split(' ')[0]})` : t('nav.signInRegister')}
          </Link>
          <Link to="/admin" className="btn btn-secondary btn-block btn-sm">
            <ShieldCheck size={15} />
            {t('nav.adminDashboardDemo')}
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Header;
