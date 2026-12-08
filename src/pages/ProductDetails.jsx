import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  Star,
  Clock,
  Scale,
  Plus,
  Minus,
  Check,
  Sparkles
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import ProductCard from '../components/ProductCard';
import fallbackImg from '../assets/images/interior-lounge.jpg';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, openCart } = useCart();
  const { t, formatPrice, localizeProduct, localizeCategory } = useLanguage();

  const rawProduct = useMemo(() => products.find((p) => p.id === id), [products, id]);
  const product = useMemo(() => localizeProduct(rawProduct), [rawProduct, localizeProduct]);
  const [quantity, setQuantity] = useState(1);
  const [imgSrc, setImgSrc] = useState(rawProduct?.image || fallbackImg);

  useEffect(() => {
    setQuantity(1);
    setImgSrc(rawProduct?.image || fallbackImg);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, rawProduct]);

  const relatedProducts = useMemo(() => {
    if (!rawProduct) return [];
    const sameCategory = products.filter(
      (p) => p.category === rawProduct.category && p.id !== rawProduct.id
    );
    if (sameCategory.length >= 4) return sameCategory.slice(0, 4);
    const others = products.filter(
      (p) => p.id !== rawProduct.id && !sameCategory.some((s) => s.id === p.id)
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [products, rawProduct]);

  if (!product) {
    return (
      <div className="page-wrapper">
        <section className="section">
          <div className="container" style={{ textAlign: 'center', maxWidth: '520px' }}>
            <h1 style={{ fontSize: '2.4rem', marginBottom: '0.75rem' }}>{t('product.notFoundTitle')}</h1>
            <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('product.notFoundDesc')}</p>
            <Link to="/menu" className="btn btn-primary">{t('product.backToMenu')}</Link>
          </div>
        </section>
      </div>
    );
  }

  const localizedCat = localizeCategory(product.category, product.category);

  const handleAddToCart = () => addToCart(rawProduct, quantity);
  const handleOrderNow = () => {
    addToCart(rawProduct, quantity);
    openCart();
  };

  return (
    <div className="page-wrapper">
      <section className="section" style={{ paddingTop: 'var(--space-10)' }}>
        <div className="container">
          <div style={{ marginBottom: 'var(--space-8)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} />
              {t('product.back')}
            </button>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <Link to="/" style={{ color: 'var(--text-muted)' }}>{t('nav.home')}</Link>
              {' / '}
              <Link to={`/menu?category=${encodeURIComponent(product.category)}`} style={{ color: 'var(--text-muted)' }}>
                {localizedCat.name}
              </Link>
              {' / '}
              <span style={{ color: 'var(--accent-gold-light)' }}>{product.name}</span>
            </div>
          </div>

          <div className="product-detail-layout">
            <div className="product-detail-image">
              <img
                src={imgSrc}
                alt={product.name}
                onError={() => setImgSrc(fallbackImg)}
              />
            </div>

            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                <span className="badge badge-soft-gold">{localizedCat.name}</span>
                {product.discountPercent > 0 && (
                  <span className="badge badge-gold">
                    {t('product.saveBadge', { percent: product.discountPercent })}
                  </span>
                )}
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--cream)'
                  }}
                >
                  <Star size={15} fill="var(--accent-gold)" stroke="var(--accent-gold)" />
                  {Number(product.rating || 4.8).toFixed(1)}
                </span>
              </div>

              <h1 style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', marginBottom: '1rem' }}>
                {product.name}
              </h1>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.9rem', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-gold-light)' }}>
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span style={{ fontSize: '1.1rem', color: 'var(--text-subtle)', textDecoration: 'line-through' }}>
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <p style={{ color: 'var(--cream-soft)', fontSize: '1.02rem', marginBottom: '1.5rem' }}>
                {product.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  padding: '1rem 1.25rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  marginBottom: '1.5rem'
                }}
              >
                {product.servingSize && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem' }}>
                    <Scale size={16} className="text-gold" />
                    <span className="text-muted">{t('product.serving')}</span>
                    <strong>{product.servingSize}</strong>
                  </div>
                )}
                {product.prepTime && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem' }}>
                    <Clock size={16} className="text-gold" />
                    <span className="text-muted">{t('product.prepTime')}</span>
                    <strong>{product.prepTime}</strong>
                  </div>
                )}
              </div>

              {Array.isArray(product.ingredients) && product.ingredients.length > 0 && (
                <div style={{ marginBottom: '1.75rem' }}>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.65rem' }}>
                    {t('product.ingredientsTitle')}
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {product.ingredients.map((ing) => (
                      <span
                        key={ing}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.4rem 0.85rem',
                          borderRadius: 'var(--radius-pill)',
                          backgroundColor: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: '0.82rem',
                          color: 'var(--cream-soft)'
                        }}
                      >
                        <Check size={13} className="text-gold" />
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '1rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border-subtle)'
                }}
              >
                <div className="qty-stepper" style={{ height: '48px' }}>
                  <button
                    type="button"
                    style={{ width: 44, height: 46 }}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <span style={{ minWidth: 42, fontSize: '1rem' }}>{quantity}</span>
                  <button
                    type="button"
                    style={{ width: 44, height: 46 }}
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  style={{ flex: 1, minWidth: '210px' }}
                  onClick={handleAddToCart}
                >
                  <ShoppingBag size={18} />
                  {t('product.addToCart')} &bull; {formatPrice(product.price * quantity)}
                </button>

                <button
                  type="button"
                  className="btn btn-outline btn-lg"
                  onClick={handleOrderNow}
                >
                  <Sparkles size={17} />
                  {t('product.quickOrder')}
                </button>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div style={{ marginTop: 'var(--space-20)' }}>
              <div className="section-header">
                <div>
                  <span className="eyebrow">{t('product.pairingsEyebrow')}</span>
                  <h2 className="section-title">{t('product.mayAlsoEnjoy')}</h2>
                </div>
                <Link to={`/menu?category=${encodeURIComponent(product.category)}`} className="btn btn-outline btn-sm">
                  {t('product.moreIn', { category: localizedCat.name })}
                </Link>
              </div>
              <div className="products-grid">
                {relatedProducts.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
