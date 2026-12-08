import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TRANSLATIONS } from '../data/translations';
import {
  CATEGORY_TRANSLATIONS,
  PRODUCT_TRANSLATIONS,
  TABLE_TRANSLATIONS,
  STATUS_TRANSLATIONS
} from '../data/productTranslations';

const LANG_STORAGE_KEY = 'aroma_royale_lang_v1';

export const LANGUAGES = [
  { code: 'uz', label: 'UZ', fullName: "O'zbekcha" },
  { code: 'ru', label: 'RU', fullName: 'Русский' },
  { code: 'en', label: 'EN', fullName: 'English' }
];

const LanguageContext = createContext(null);

const resolveKey = (obj, path) => {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && ['uz', 'ru', 'en'].includes(saved)) return saved;
    } catch {
      // ignore
    }
    return 'en';
  });

  useEffect(() => {
    localStorage.setItem(LANG_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((langCode) => {
    if (['uz', 'ru', 'en'].includes(langCode)) {
      setLanguageState(langCode);
    }
  }, []);

  const t = useCallback(
    (key, vars = {}) => {
      const dict = TRANSLATIONS[language] || TRANSLATIONS.en;
      let val = resolveKey(dict, key);
      if (val === undefined) {
        val = resolveKey(TRANSLATIONS.en, key) ?? key;
      }
      if (typeof val === 'string' && vars && Object.keys(vars).length > 0) {
        return val.replace(/\{(\w+)\}/g, (_, token) =>
          vars[token] !== undefined ? String(vars[token]) : `{${token}}`
        );
      }
      return val;
    },
    [language]
  );

  const formatPrice = useCallback(
    (amount) => {
      const num = Number(amount) || 0;
      const formatted = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      const unit = TRANSLATIONS[language]?.currency || 'UZS';
      return `${formatted} ${unit}`;
    },
    [language]
  );

  const localizeCategory = useCallback(
    (catId, fallbackName, fallbackDesc = '') => {
      if (language === 'en') {
        return { name: fallbackName || catId, description: fallbackDesc };
      }
      const entry = CATEGORY_TRANSLATIONS[catId]?.[language];
      return {
        name: entry?.name || fallbackName || catId,
        description: entry?.description || fallbackDesc
      };
    },
    [language]
  );

  const localizeProduct = useCallback(
    (product) => {
      if (!product) return product;
      if (language === 'en') return product;
      const tr = PRODUCT_TRANSLATIONS[product.id]?.[language];
      if (!tr) return product;
      return {
        ...product,
        name: tr.name || product.name,
        description: tr.description || product.description
      };
    },
    [language]
  );

  const localizeTable = useCallback(
    (table) => {
      if (!table || language === 'en') return table;
      const tr = TABLE_TRANSLATIONS[table.id]?.[language];
      if (!tr) return table;
      return { ...table, ...tr };
    },
    [language]
  );

  const localizeStatus = useCallback(
    (status) => {
      if (language === 'en') return status;
      return STATUS_TRANSLATIONS[status]?.[language] || status;
    },
    [language]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        formatPrice,
        localizeCategory,
        localizeProduct,
        localizeTable,
        localizeStatus
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
};
