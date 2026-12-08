import React from 'react';
import { Clock, Sparkles, ShieldCheck, Users } from 'lucide-react';
import ReservationForm from '../components/ReservationForm';
import { useLanguage } from '../context/LanguageContext';
import interiorLoungeImg from '../assets/images/interior-lounge.jpg';

const Reservation = () => {
  const { t } = useLanguage();

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('reservation.eyebrow')}</span>
          <h1>{t('reservation.title')}</h1>
          <p>{t('reservation.desc')}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-10)' }}>
        <div className="container">
          <div className="two-col-layout">
            <ReservationForm />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--accent-gold-border)' }}>
                <img src={interiorLoungeImg} alt="AROMA ROYALE Dining Lounge" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              </div>

              <div className="card">
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t('reservation.notesTitle')}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Clock size={18} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ color: 'var(--cream)', display: 'block' }}>{t('reservation.note1Title')}</strong>
                      {t('reservation.note1Desc')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Users size={18} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ color: 'var(--cream)', display: 'block' }}>{t('reservation.note2Title')}</strong>
                      {t('reservation.note2Desc')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <ShieldCheck size={18} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ color: 'var(--cream)', display: 'block' }}>{t('reservation.note3Title')}</strong>
                      {t('reservation.note3Desc')}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Sparkles size={18} className="text-gold" style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <strong style={{ color: 'var(--cream)', display: 'block' }}>{t('reservation.note4Title')}</strong>
                      {t('reservation.note4Desc')}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reservation;
