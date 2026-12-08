import React, { useState } from 'react';
import { Tag, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const PromoCode = () => {
  const { appliedPromo, applyPromoCode, removePromoCode } = useCart();
  const { t } = useLanguage();
  const [inputCode, setInputCode] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = applyPromoCode(inputCode);
    setFeedback(res);
    if (res.ok) {
      setInputCode('');
    }
  };

  return (
    <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
      <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
        {t('promo.label')}
      </label>

      {appliedPromo ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--status-success-bg)',
            border: '1px solid rgba(95, 168, 118, 0.35)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <CheckCircle2 size={17} style={{ color: 'var(--status-success)' }} />
            <div>
              <strong style={{ color: 'var(--cream)', fontSize: '0.88rem' }}>
                {appliedPromo.code}
              </strong>
              <span style={{ color: 'var(--status-success)', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
                (-{appliedPromo.percent}%)
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              removePromoCode();
              setFeedback(null);
            }}
            aria-label="Remove promo code"
            style={{ color: 'var(--text-muted)', display: 'flex', padding: '0.2rem' }}
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Tag
              size={15}
              style={{
                position: 'absolute',
                left: '0.85rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-subtle)'
              }}
            />
            <input
              type="text"
              value={inputCode}
              onChange={(e) => {
                setInputCode(e.target.value);
                if (feedback) setFeedback(null);
              }}
              placeholder={t('promo.placeholder')}
              className="form-input"
              style={{ paddingLeft: '2.35rem', textTransform: 'uppercase' }}
              aria-label={t('promo.label')}
            />
          </div>
          <button type="submit" className="btn btn-outline btn-sm">
            {t('promo.apply')}
          </button>
        </form>
      )}

      {feedback && !appliedPromo && (
        <div
          style={{
            marginTop: '0.5rem',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: feedback.ok ? 'var(--status-success)' : 'var(--status-danger)'
          }}
        >
          {feedback.ok ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
          <span>{feedback.message}</span>
        </div>
      )}

      {!appliedPromo && (
        <p className="form-helper" style={{ marginTop: '0.45rem' }}>
          {t('promo.helper')}
        </p>
      )}
    </div>
  );
};

export default PromoCode;
