import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import fallbackImg from '../assets/images/interior-lounge.jpg';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { t, formatPrice, localizeProduct, localizeCategory } = useLanguage();
  const [imgSrc, setImgSrc] = useState(product.image || fallbackImg);

  const localized = localizeProduct(product);
  const localizedCat = localizeCategory(product.category, product.category);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
  };

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-media">
        <img
          src={imgSrc}
          alt={localized.name}
          loading="lazy"
          onError={() => setImgSrc(fallbackImg)}
        />
        <div className="product-card-badges">
          {product.discountPercent > 0 ? (
            <span className="badge badge-gold">
              {t('product.offerBadge', { percent: product.discountPercent })}
            </span>
          ) : (
            <span />
          )}
          {product.featured && (
            <span
              className="badge badge-soft-gold"
              style={{ backdropFilter: 'blur(8px)', backgroundColor: 'rgba(26,16,12,0.75)' }}
            >
              {t('product.chefPick')}
            </span>
          )}
        </div>
      </Link>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{localizedCat.name}</span>
          <span className="product-card-rating">
            <Star size={13} fill="var(--accent-gold)" stroke="var(--accent-gold)" />
            {Number(product.rating || 4.8).toFixed(1)}
          </span>
        </div>

        <h3 className="product-card-title">
          <Link to={`/product/${product.id}`}>{localized.name}</Link>
        </h3>

        <p className="product-card-desc">{localized.description}</p>

        <div className="product-card-price-row">
          <span className="product-price">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="product-price-old">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <div className="product-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleAdd}
          >
            <ShoppingBag size={15} />
            {t('product.addToCart')}
          </button>
          <Link
            to={`/product/${product.id}`}
            className="btn btn-secondary btn-sm"
            aria-label={`${t('product.details')}: ${localized.name}`}
            title={t('product.details')}
          >
            <Eye size={15} />
            {t('product.details')}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
