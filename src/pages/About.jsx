import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Heart, Coffee, ShieldCheck, ArrowRight, CalendarDays, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import heroCafeImg from '../assets/images/hero-cafe.jpg';
import interiorLoungeImg from '../assets/images/interior-lounge.jpg';

const TEAM_DATA = [
  {
    name: 'Rustam Alimov',
    role: { en: 'Executive Chef', uz: 'Bosh oshpaz', ru: 'Шеф-повар' },
    bio: {
      en: 'Trained across Milan and Paris, Chef Rustam leads our seasonal culinary program blending European fine dining with contemporary cafe comfort.',
      uz: 'Milan va Parijda tahsil olgan oshpaz Rustam yevropacha nozik oshxona va zamonaviy kafe taomlarini uyg‘unlashtiradi.',
      ru: 'Прошёл стажировки в Милане и Париже, возглавляет сезонное меню, объединяя высокую европейскую кухню и комфорт гранд-кафе.'
    },
    image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Elena Rostova',
    role: { en: 'Head Pastry Chef', uz: 'Bosh qandolatchi', ru: 'Шеф-кондитер' },
    bio: {
      en: 'Specialist in French laminated dough and mirror-glaze patisserie, crafting our signature Gold Leaf Opera Torte and daily viennoiserie.',
      uz: 'Fransuz qatlama pishiriqlari va oyna glazurli tortlar ustasi — Oltin bargli Opera tortining muallifi.',
      ru: 'Мастер французской слоёной выпечки и авторских тортов — создательница фирменного торта Опера с сусальным золотом.'
    },
    image: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Sardor Bekmurodov',
    role: { en: 'Head Coffee Roaster', uz: 'Bosh qahva ustasi', ru: 'Шеф-обжарщик кофе' },
    bio: {
      en: 'Q-Grader and specialty roasting artisan overseeing micro-lot roast profiles and signature beverage craftsmanship.',
      uz: 'Q-Grader va specialty qahva qovurish ustasi — mikrolot profillari va mualliflik ichimliklariga mas’ul.',
      ru: 'Q-грейдер и мастер спешелти-обжарки, отвечающий за профили микролотов и авторскую кофейную карту.'
    },
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80'
  },
  {
    name: 'Nargiza Saidova',
    role: { en: 'Hospitality Director', uz: "Mehmondo'stlik direktori", ru: 'Директор по гостеприимству' },
    bio: {
      en: 'Curates the AROMA ROYALE guest journey, private dining salon events, and our warm concierge service standards.',
      uz: "AROMA ROYALE mehmonlarni kutib olish standartlari, VIP salon tadbirlari va konsyerj xizmatini boshqaradi.",
      ru: 'Курирует стандарты сервиса AROMA ROYALE, частные мероприятия в VIP-салоне и работу консьерж-службы.'
    },
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80'
  }
];

const INTERIOR_GALLERY = [
  { src: heroCafeImg, title: { en: 'The Grand Espresso Bar & Main Hall', uz: 'Grand Espresso Bar va Asosiy Zal', ru: 'Гранд Эспрессо-бар и Основной зал' } },
  { src: interiorLoungeImg, title: { en: 'Candlelit Velvet Dining Lounge', uz: "Sham yorug'idagi Baxmal Lounge", ru: 'Бархатный лаунж при свечах' } },
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80', title: { en: 'Morning Sunlight at the Patisserie Counter', uz: 'Tonggi quyosh nuri va qandolatchilik peshtaxtasi', ru: 'Утренний свет у витрины кондитерской' } },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80', title: { en: 'Evening Salon & Private Dining Tables', uz: 'Kechki salon va shaxsiy stollar', ru: 'Вечерний салон и приватные столики' } }
];

const About = () => {
  const { language, t } = useLanguage();
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const values = [
    { icon: Coffee, title: t('about.v1Title'), description: t('about.v1Desc') },
    { icon: Heart, title: t('about.v2Title'), description: t('about.v2Desc') },
    { icon: Award, title: t('about.v3Title'), description: t('about.v3Desc') },
    { icon: ShieldCheck, title: t('about.v4Title'), description: t('about.v4Desc') }
  ];

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('about.eyebrow')}</span>
          <h1>{t('about.title')}</h1>
          <p>{t('about.desc')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="product-detail-layout" style={{ alignItems: 'center' }}>
            <div className="product-detail-image">
              <img src={interiorLoungeImg} alt="AROMA ROYALE Dining Lounge" />
            </div>

            <div>
              <span className="eyebrow">{t('about.storyEyebrow')}</span>
              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                {t('tagline')}
              </h2>
              <p className="text-muted" style={{ marginBottom: '1rem' }}>{t('about.storyP1')}</p>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('about.storyP2')}</p>

              <div className="card" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--accent-gold-border)' }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.16em', color: 'var(--accent-gold)', marginBottom: '0.4rem' }}>
                  {t('about.missionLabel')}
                </div>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', fontStyle: 'italic', color: 'var(--cream)' }}>
                  {t('about.missionQuote')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header section-header-centered">
            <span className="eyebrow eyebrow-centered">{t('about.valuesEyebrow')}</span>
            <h2 className="section-title">{t('about.valuesTitle')}</h2>
          </div>

          <div className="features-grid">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="feature-card">
                  <div className="feature-icon"><Icon size={24} /></div>
                  <h3 style={{ fontSize: '1.38rem', marginBottom: '0.55rem' }}>{val.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header section-header-centered">
            <span className="eyebrow eyebrow-centered">{t('about.teamEyebrow')}</span>
            <h2 className="section-title">{t('about.teamTitle')}</h2>
            <p className="section-subtitle">{t('about.teamSub')}</p>
          </div>

          <div className="products-grid">
            {TEAM_DATA.map((member) => (
              <div key={member.name} className="product-card">
                <div className="product-card-media" style={{ aspectRatio: '4/4' }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.src = interiorLoungeImg; }}
                  />
                </div>
                <div className="product-card-body">
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.3rem' }}>
                    {member.role[language] || member.role.en}
                  </div>
                  <h3 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>{member.name}</h3>
                  <p className="text-muted" style={{ fontSize: '0.88rem' }}>{member.bio[language] || member.bio.en}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">{t('about.interiorEyebrow')}</span>
              <h2 className="section-title">{t('about.interiorTitle')}</h2>
              <p className="section-subtitle">{t('about.interiorSub')}</p>
            </div>
            <Link to="/reservation" className="btn btn-primary">
              <CalendarDays size={16} />
              {t('about.reserveYourTable')}
            </Link>
          </div>

          <div className="offers-grid">
            {INTERIOR_GALLERY.map((photo, idx) => {
              const titleText = photo.title[language] || photo.title.en;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedPhoto({ src: photo.src, title: titleText })}
                  style={{
                    position: 'relative',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                    aspectRatio: '16/10',
                    padding: 0,
                    textAlign: 'left'
                  }}
                >
                  <img src={photo.src} alt={titleText} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 'auto 0 0 0',
                      padding: '1.25rem',
                      background: 'linear-gradient(transparent, rgba(20, 12, 8, 0.9))',
                      color: 'var(--cream)',
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.35rem'
                    }}
                  >
                    {titleText}
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--space-12)' }}>
            <Link to="/menu" className="btn btn-outline btn-lg">
              {t('about.exploreCulinary')}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div className="modal-backdrop" onClick={() => setSelectedPhoto(null)} role="dialog" aria-modal="true">
          <div className="modal-content" style={{ maxWidth: '860px', padding: '1.25rem' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>{selectedPhoto.title}</strong>
              <button type="button" className="icon-btn" onClick={() => setSelectedPhoto(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <img src={selectedPhoto.src} alt={selectedPhoto.title} style={{ width: '100%', maxHeight: '72vh', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default About;
