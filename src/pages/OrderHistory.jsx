import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Receipt, RotateCcw, ArrowRight, ShoppingBag } from 'lucide-react';
import { getOrders } from '../services/orderService';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const OrderHistory = () => {
  const { addToCart, products, openCart } = useCart();
  const { t, formatPrice, localizeProduct, localizeStatus } = useLanguage();
  const orders = useMemo(() => getOrders(), []);

  const handleReorder = (order) => {
    order.items.forEach((item) => {
      const liveProduct = products.find((p) => p.id === item.id) || item;
      addToCart(liveProduct, item.quantity);
    });
    openCart();
  };

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('orderHistory.eyebrow')}</span>
          <h1>{t('orderHistory.title')}</h1>
          <p>{t('orderHistory.desc')}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-10)' }}>
        <div className="container">
          {orders.length === 0 ? (
            <div className="card-elevated" style={{ textAlign: 'center', padding: 'var(--space-16) var(--space-6)' }}>
              <ShoppingBag size={40} className="text-gold" style={{ margin: '0 auto 1rem' }} />
              <h2 style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>{t('orderHistory.emptyTitle')}</h2>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('orderHistory.emptyDesc')}</p>
              <Link to="/menu" className="btn btn-primary">
                {t('home.exploreMenu')} <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {orders.map((order) => (
                <div key={order.id} className="card-elevated" style={{ padding: 'var(--space-6)' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      paddingBottom: '1rem',
                      borderBottom: '1px solid var(--border-subtle)',
                      marginBottom: '1rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <Receipt size={20} className="text-gold" />
                      <strong style={{ fontFamily: 'monospace', fontSize: '1.05rem', color: 'var(--accent-gold-light)' }}>
                        {order.id}
                      </strong>
                      <span className="text-muted" style={{ fontSize: '0.84rem' }}>
                        {new Date(order.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span
                        className={`badge ${
                          order.status === 'Completed'
                            ? 'badge-success'
                            : order.status === 'Cancelled'
                            ? 'badge-danger'
                            : order.status === 'Preparing'
                            ? 'badge-warning'
                            : 'badge-soft-gold'
                        }`}
                      >
                        {localizeStatus(order.status)}
                      </span>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => handleReorder(order)}
                      >
                        <RotateCcw size={14} />
                        {t('orderHistory.reorder')}
                      </button>
                    </div>
                  </div>

                  <div className="two-col-layout" style={{ gap: '1.5rem' }}>
                    <div>
                      <div className="form-label" style={{ marginBottom: '0.6rem' }}>{t('orderHistory.items')}</div>
                      {order.items.map((item) => {
                        const loc = localizeProduct(item);
                        return (
                          <div key={item.id} className="summary-row" style={{ padding: '0.35rem 0' }}>
                            <span style={{ color: 'var(--cream)' }}>
                              {loc.name} <span className="text-muted">&times; {item.quantity}</span>
                            </span>
                            <span>{formatPrice(item.price * item.quantity)}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="card" style={{ backgroundColor: 'var(--bg-primary-deep)', padding: '1rem 1.25rem' }}>
                      <div className="summary-row" style={{ padding: '0.35rem 0' }}>
                        <span>{t('payment.guest')}</span>
                        <span style={{ color: 'var(--cream)' }}>{order.customer?.fullName}</span>
                      </div>
                      <div className="summary-row" style={{ padding: '0.35rem 0' }}>
                        <span>{t('orderHistory.method')}</span>
                        <span>
                          {order.deliveryMethod === 'pickup' ? t('orderSuccess.pickupLabel') : t('orderSuccess.deliveryLabel')}
                        </span>
                      </div>
                      <div className="summary-row" style={{ padding: '0.35rem 0' }}>
                        <span>{t('orderHistory.payment')}</span>
                        <span style={{ color: 'var(--accent-gold-light)', textAlign: 'right' }}>{order.paymentStatus}</span>
                      </div>
                      <div className="summary-row total" style={{ marginTop: '0.5rem', paddingTop: '0.6rem', fontSize: '1.05rem' }}>
                        <span>{t('cart.total')}</span>
                        <span style={{ color: 'var(--accent-gold-light)' }}>{formatPrice(order.total)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default OrderHistory;
