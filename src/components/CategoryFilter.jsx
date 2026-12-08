import React from 'react';
import { CATEGORIES } from '../data/categories';
import { useLanguage } from '../context/LanguageContext';

const CategoryFilter = ({ selectedCategory, onSelectCategory, products = [] }) => {
  const { localizeCategory } = useLanguage();

  const getCount = (catId) => {
    if (catId === 'all') return products.length;
    return products.filter((p) => p.category === catId).length;
  };

  return (
    <div className="category-filter" role="tablist" aria-label="Menu categories">
      {CATEGORIES.map((category) => {
        const isActive = selectedCategory === category.id;
        const localized = localizeCategory(category.id, category.name, category.description);
        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`category-pill ${isActive ? 'active' : ''}`}
            onClick={() => onSelectCategory(category.id)}
          >
            <span>{localized.name}</span>
            <span style={{ opacity: isActive ? 0.85 : 0.6, fontSize: '0.75rem' }}>
              ({getCount(category.id)})
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
