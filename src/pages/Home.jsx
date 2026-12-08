import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Coffee,
  Award,
  ChefHat,
  Sparkles,
  Star,
  Instagram,
  Copy,
  Check,
  Mail,
  X
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/ProductCard';
import heroCafeImg from '../assets/images/hero-cafe.jpg';
import interiorLoungeImg from '../assets/images/interior-lounge.jpg';

const GALLERY_IMAGES = [
  { id: 'gal-1', src: heroCafeImg, caption: 'AROMA ROYALE Grand Espresso Bar' },
  {
    id: 'gal-2',
    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
    caption: 'Royale Gold Espresso'
  },
  {
    id: 'gal-3',
    src: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80',
    caption: 'Espresso Tiramisu Royale'
  },
  { id: 'gal-4', src: interiorLoungeImg, caption: 'AROMA ROYALE Velvet Dining Lounge' },
  {
    id: 'gal-5',
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    caption: 'Prime Filet Mignon Espresso Jus'
  },
  {
    id: 'gal-6',
    src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    caption: 'Gold Leaf Opera Torte'
  }
];

const Home = () => {
  const { products, applyPromoCode, addToast } = useCart();
  const { t } = useLanguage();
  const [copiedCode, setCopiedCode] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  const whyChooseUs = [
    { icon: Coffee, title: t('home.why1Title'), description: t('home.why1Desc') },
    { icon: ChefHat, title: t('home.why2Title'), description: t('home.why2Desc') },
    { icon: Sparkles, title: t('home.why3Title'), description: t('home.why3Desc') },
    { icon: Award, title: t('home.why4Title'), description: t('home.why4Desc') }
  ];

  const reviews = [
    { id: 1, name: 'Kamola Tursunova', role: t('home.review1Role'), rating: 5, quote: t('home.review1Quote') },
    { id: 2, name: 'Timur Abdullaev', role: t('home.review2Role'), rating: 5, quote: t('home.review2Quote') },
    { id: 3, name: 'Sofia Mironova', role: t('home.review3Role'), rating: 5, quote: t('home.review3Quote') }
  ];

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const featuredDishes = useMemo(
    () => products.filter((p) => p.featured).slice(0, 4),
    [products]
  );

  const popularCoffees = useMemo(
    () => products.filter((p) => p.category === 'Coffee').slice(0, 4),
    [products]
  );

  const bestSellingDesserts = useMemo(
    () =>
      products
        .filter((p) => p.category === 'Desserts' || p.category === 'Cakes')
        .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
        .slice(0, 4),
    [products]
  );

  const handleCopyAndApply = (code) => {
    applyPromoCode(code);
    setCopiedCode(code);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setTimeout(() => setCopiedCode(''), 2500);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      addToast(t('home.newsletterPlaceholder'), 'error');
      return;
    }
    try {
      const existing = JSON.parse(localStorage.getItem('aroma_royale_newsletter_v1') || '[]');
      if (!existing.includes(trimmed)) {
        existing.push(trimmed);
        localStorage.setItem('aroma_royale_newsletter_v1', JSON.stringify(existing));
      }
    } catch {
      // ignore
    }
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    addToast(t('toast.subscribedMsg'), 'success', t('toast.subscribedTitle'));
  };

  return (
    <div className="page-wrapper">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-bg">
          <img src={heroCafeImg} alt="AROMA ROYALE Luxury Cafe Interior" />
          <div className="hero-overlay" />
        </div>

        <div className="container">
          <div className="hero-content">
            <span className="eyebrow">{t('home.heroEyebrow')}</span>
            <h1 className="hero-title">AROMA ROYALE</h1>
            <p className="hero-tagline">&ldquo;{t('tagline')}&rdquo;</p>
            <p className="hero-description">{t('home.heroDesc')}</p>

            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary btn-lg">
                {t('home.exploreMenu')}
                <ArrowRight size={18} />
              </Link>
              <Link to="/reservation" className="btn btn-outline btn-lg">
                <CalendarDays size={18} />
                {t('home.reserveTable')}
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-value">{products.length}+</div>
                <div className="hero-stat-label">{t('home.statCreations')}</div>
              </div>
              <div>
                <div className="hero-stat-value">11</div>
                <div className="hero-stat-label">{t('home.statCategories')}</div>
              </div>
              <div>
                <div className="hero-stat-value">4.9</div>
                <div className="hero-stat-label">{t('home.statRating')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="section">
        <div className="container reveal">
          <div className="section-header">
            <div>
              <span className="eyebrow">{t('home.featuredEyebrow')}</span>
              <h2 className="section-title">{t('home.featuredTitle')}</h2>
              <p className="section-subtitle">{t('home.featuredSub')}</p>
            </div>
            <Link to="/menu" className="btn btn-outline">
              {t('home.viewFullMenu')}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="products-grid">
            {featuredDishes.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR COFFEE */}
      <section className="section section-alt">
        <div className="container reveal">
          <div className="section-header">
            <div>
              <span className="eyebrow">{t('home.coffeeEyebrow')}</span>
              <h2 className="section-title">{t('home.coffeeTitle')}</h2>
              <p className="section-subtitle">{t('home.coffeeSub')}</p>
            </div>
            <Link to="/menu?category=Coffee" className="btn btn-outline">
              {t('home.allCoffee')}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="products-grid">
            {popularCoffees.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="section">
        <div className="container reveal">
          <div className="section-header section-header-centered">
            <span className="eyebrow eyebrow-centered">{t('home.offersEyebrow')}</span>
            <h2 className="section-title">{t('home.offersTitle')}</h2>
            <p className="section-subtitle">{t('home.offersSub')}</p>
          </div>

          <div className="offers-grid">
            <div className="offer-card">
              <div>
                <span className="badge badge-gold" style={{ marginBottom: '1rem' }}>
                  {t('home.offer1Badge')}
                </span>
                <h3 style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>
                  {t('home.offer1Title')}
                </h3>
                <p className="text-muted">{t('home.offer1Desc')}</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                <span className="promo-chip">WELCOME10</span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleCopyAndApply('WELCOME10')}
                >
                  {copiedCode === 'WELCOME10' ? <Check size={15} /> : <Copy size={15} />}
                  {copiedCode === 'WELCOME10' ? t('home.appliedToCart') : t('home.applyCode')}
                </button>
              </div>
            </div>

            <div className="offer-card">
              <div>
                <span className="badge badge-soft-gold" style={{ marginBottom: '1rem' }}>
                  {t('home.offer2Badge')}
                </span>
                <h3 style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>
                  {t('home.offer2Title')}
                </h3>
                <p className="text-muted">{t('home.offer2Desc')}</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                <span className="promo-chip">AROMA15</span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => handleCopyAndApply('AROMA15')}
                >
                  {copiedCode === 'AROMA15' ? <Check size={15} /> : <Copy size={15} />}
                  {copiedCode === 'AROMA15' ? t('home.appliedToCart') : t('home.applyCode')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEST-SELLING DESSERTS */}
      <section className="section section-alt">
        <div className="container reveal">
          <div className="section-header">
            <div>
              <span className="eyebrow">{t('home.dessertsEyebrow')}</span>
              <h2 className="section-title">{t('home.dessertsTitle')}</h2>
              <p className="section-subtitle">{t('home.dessertsSub')}</p>
            </div>
            <Link to="/menu?category=Desserts" className="btn btn-outline">
              {t('home.explorePatisserie')}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="products-grid">
            {bestSellingDesserts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section">
        <div className="container reveal">
          <div className="section-header section-header-centered">
            <span className="eyebrow eyebrow-centered">{t('home.whyEyebrow')}</span>
            <h2 className="section-title">{t('home.whyTitle')}</h2>
            <p className="section-subtitle">{t('home.whySub')}</p>
          </div>

          <div className="features-grid">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>{item.title}</h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="section section-alt">
        <div className="container reveal">
          <div className="section-header section-header-centered">
            <span className="eyebrow eyebrow-centered">{t('home.reviewsEyebrow')}</span>
            <h2 className="section-title">{t('home.reviewsTitle')}</h2>
          </div>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <blockquote key={review.id} className="review-card">
                <div>
                  <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={16}
                        fill="var(--accent-gold)"
                        stroke="var(--accent-gold)"
                      />
                    ))}
                  </div>
                  <p style={{ color: 'var(--cream-soft)', fontSize: '0.96rem', fontStyle: 'italic' }}>
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <footer style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                  <div style={{ fontWeight: 600, color: 'var(--cream)' }}>{review.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--accent-gold)' }}>{review.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM GALLERY */}
      <section className="section">
        <div className="container reveal">
          <div className="section-header">
            <div>
              <span className="eyebrow">@aromaroyale.official</span>
              <h2 className="section-title">{t('home.galleryTitle')}</h2>
            </div>
            <Link to="/about" className="btn btn-outline btn-sm">
              <Instagram size={16} />
              {t('home.viewInterior')}
            </Link>
          </div>

          <div className="gallery-grid">
            {GALLERY_IMAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="gallery-item"
                onClick={() => setLightboxItem(item)}
                aria-label={item.caption}
              >
                <img src={item.src} alt={item.caption} loading="lazy" />
                <div className="gallery-item-overlay">
                  <Instagram size={24} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container reveal">
          <div className="newsletter-box">
            <div>
              <span className="eyebrow">{t('home.newsletterEyebrow')}</span>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '0.6rem' }}>
                {t('home.newsletterTitle')}
              </h2>
              <p className="text-muted">{t('home.newsletterDesc')}</p>
            </div>

            <div>
              {newsletterSubscribed ? (
                <div
                  className="notice-banner"
                  style={{
                    borderColor: 'rgba(95, 168, 118, 0.4)',
                    backgroundColor: 'var(--status-success-bg)'
                  }}
                >
                  <Check size={18} style={{ color: 'var(--status-success)' }} />
                  <span>{t('home.newsletterSuccess')}</span>
                </div>
              ) : (
                <form className="newsletter-form" onSubmit={handleNewsletterSubmit} noValidate>
                  <input
                    type="email"
                    className="form-input"
                    placeholder={t('home.newsletterPlaceholder')}
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    aria-label={t('home.newsletterPlaceholder')}
                  />
                  <button type="submit" className="btn btn-primary">
                    <Mail size={16} />
                    {t('home.subscribe')}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="modal-backdrop"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-content"
            style={{ maxWidth: '820px', padding: '1.25rem' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <span className="text-gold" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                AROMA ROYALE
              </span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setLightboxItem(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={lightboxItem.src}
              alt={lightboxItem.caption}
              style={{
                width: '100%',
                maxHeight: '68vh',
                objectFit: 'cover',
                borderRadius: 'var(--radius-md)'
              }}
            />
            <p className="text-muted" style={{ marginTop: '0.85rem', fontSize: '0.92rem' }}>
              {lightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
