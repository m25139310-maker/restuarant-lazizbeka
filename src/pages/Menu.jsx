import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Sparkles, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES } from '../data/categories';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';

const Menu = () => {
  const { products } = useCart();
  const { t, localizeCategory, localizeProduct } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [discountedOnly, setDiscountedOnly] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: catId }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (discountedOnly) {
      list = list.filter((p) => (p.discountPercent || 0) > 0);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((p) => {
        const loc = localizeProduct(p);
        const catLoc = localizeCategory(p.category, p.category);
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          loc.name.toLowerCase().includes(q) ||
          loc.description.toLowerCase().includes(q) ||
          catLoc.name.toLowerCase().includes(q)
        );
      });
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else {
      list.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }

    return list;
  }, [products, selectedCategory, discountedOnly, searchQuery, sortBy, localizeProduct, localizeCategory]);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);
  const localizedActiveCat = activeCategoryObj
    ? localizeCategory(activeCategoryObj.id, activeCategoryObj.name, activeCategoryObj.description)
    : null;

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('popularity');
    setDiscountedOnly(false);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('menu.eyebrow')}</span>
          <h1>{t('menu.title')}</h1>
          <p>{localizedActiveCat?.description || t('menu.defaultDesc')}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-10)' }}>
        <div className="container">
          <div className="menu-toolbar">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder={t('menu.searchPlaceholder')}
            />

            <div className="menu-filters-right">
              <button
                type="button"
                className={`category-pill ${discountedOnly ? 'active' : ''}`}
                onClick={() => setDiscountedOnly((prev) => !prev)}
              >
                <Sparkles size={15} />
                {t('menu.specialOffersOnly')}
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <SlidersHorizontal size={16} className="text-gold" />
                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  style={{ width: 'auto', minWidth: '190px', borderRadius: 'var(--radius-pill)', padding: '0.65rem 1.1rem' }}
                >
                  <option value="popularity">{t('menu.sortPopular')}</option>
                  <option value="price-asc">{t('menu.sortPriceAsc')}</option>
                  <option value="price-desc">{t('menu.sortPriceDesc')}</option>
                  <option value="rating">{t('menu.sortRating')}</option>
                </select>
              </div>
            </div>
          </div>

          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
            products={products}
          />

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: 'var(--space-6)',
              color: 'var(--text-muted)',
              fontSize: '0.9rem'
            }}
          >
            <span>
              {t('menu.showing', { shown: filteredProducts.length, total: products.length })}
            </span>

            {(selectedCategory !== 'all' || searchQuery || discountedOnly || sortBy !== 'popularity') && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={resetFilters}>
                <RotateCcw size={14} />
                {t('menu.resetFilters')}
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="card-elevated" style={{ textAlign: 'center', padding: 'var(--space-16) var(--space-6)' }}>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '0.6rem' }}>{t('menu.emptyTitle')}</h3>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('menu.emptyDesc')}</p>
              <button type="button" className="btn btn-primary" onClick={resetFilters}>
                {t('menu.showFullMenu')}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Menu;
