import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import brandCrest from '../assets/icons/brand-crest.svg';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: '1rem' }}>
              <img src={brandCrest} alt="AROMA ROYALE Crest" />
              <div className="brand-logo-text">
                <span className="brand-logo-name">AROMA ROYALE</span>
                <span className="brand-logo-sub">{t('brandSub')}</span>
              </div>
            </Link>
            <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1.25rem', maxWidth: '320px' }}>
              {t('footer.desc')}
            </p>
            <div style={{ display: 'flex', gap: '0.65rem' }}>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="icon-btn"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                className="icon-btn"
                aria-label="Facebook"
                title="Facebook"
              >
                <Facebook size={17} />
              </a>
              <a
                href="#telegram"
                onClick={(e) => e.preventDefault()}
                className="icon-btn"
                aria-label="Telegram"
                title="Telegram"
              >
                <Send size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t('footer.explore')}</h4>
            <div className="footer-links">
              <Link to="/">{t('nav.home')}</Link>
              <Link to="/menu">{t('footer.fullMenu')}</Link>
              <Link to="/reservation">{t('footer.tableReservation')}</Link>
              <Link to="/about">{t('footer.ourStoryTeam')}</Link>
              <Link to="/contact">{t('footer.contactLocation')}</Link>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t('footer.guestServices')}</h4>
            <div className="footer-links">
              <Link to="/cart">{t('nav.cart')}</Link>
              <Link to="/checkout">{t('footer.checkout')}</Link>
              <Link to="/account">{t('footer.myAccount')}</Link>
              <Link to="/order-history">{t('nav.orderHistory')}</Link>
              <Link to="/admin">{t('footer.adminDemo')}</Link>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t('footer.visitUs')}</h4>
            <div className="footer-links" style={{ gap: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '0.65rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                <MapPin size={17} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '3px' }} />
                <span>{t('footer.addressPlaceholder')}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                <Phone size={17} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} />
                <span>{t('footer.phonePlaceholder')}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                <Mail size={17} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} />
                <span>concierge@aromaroyale.example</span>
              </div>
              <div style={{ display: 'flex', gap: '0.65rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                <Clock size={17} style={{ color: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} />
                <span>{t('footer.hours')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} AROMA ROYALE. {t('footer.rights')}</span>
          <span>{t('footer.demoNote')}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
