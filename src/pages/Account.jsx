import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, ShoppingBag, CalendarDays, LogOut, Save, Award, XCircle, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { getOrdersByUser } from '../services/orderService';
import { getReservations, updateReservationStatus } from '../services/reservationService';

const Account = () => {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const { addToast } = useCart();
  const { t, formatPrice, localizeStatus, localizeProduct } = useLanguage();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('profile');
  const [profileForm, setProfileForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    if (user) {
      setProfileForm({
        fullName: user.fullName || '',
        phone: user.phone || '',
        address: user.address || ''
      });
      setOrders(getOrdersByUser(user.id));
      const allRes = getReservations();
      setReservations(allRes.filter((r) => r.userId === user.id || r.userId === 'guest'));
    }
  }, [user]);

  if (!isAuthenticated) {
    return (
      <div className="page-wrapper">
        <section className="section">
          <div className="container" style={{ maxWidth: '540px', textAlign: 'center' }}>
            <div className="card-elevated">
              <span className="eyebrow eyebrow-centered">{t('auth.portalEyebrow')}</span>
              <h1 style={{ fontSize: '2.2rem', marginBottom: '0.65rem' }}>{t('auth.signInPromptTitle')}</h1>
              <p className="text-muted" style={{ marginBottom: '1.5rem' }}>{t('auth.signInPromptDesc')}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <Link to="/login" className="btn btn-primary">{t('auth.signIn')}</Link>
                <Link to="/register" className="btn btn-outline">{t('auth.createAccount')}</Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!profileForm.fullName.trim()) {
      addToast(t('checkout.errName'), 'error');
      return;
    }
    updateProfile({
      fullName: profileForm.fullName.trim(),
      phone: profileForm.phone.trim(),
      address: profileForm.address.trim()
    });
    addToast(t('auth.saveChanges'), 'success');
  };

  const handleCancelReservation = (resId) => {
    updateReservationStatus(resId, 'Cancelled');
    const updated = getReservations().filter((r) => r.userId === user.id || r.userId === 'guest');
    setReservations(updated);
    addToast(`${resId}`, 'info');
  };

  const handleLogout = () => {
    logout();
    addToast(t('auth.signOut'), 'info');
    navigate('/');
  };

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <span className="eyebrow"><Award size={13} /> {user.tier || 'Royale Member'}</span>
              <h1>{t('auth.welcomeUser', { name: user.fullName })}</h1>
              <p>{user.email} &bull; {t('auth.memberSince', { date: user.memberSince })}</p>
            </div>
            <button type="button" className="btn btn-outline" onClick={handleLogout}>
              <LogOut size={16} />
              {t('auth.signOut')}
            </button>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-10)' }}>
        <div className="container">
          <div className="tabs-bar">
            <button type="button" className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
              <User size={16} />
              {t('auth.tabProfile')}
            </button>
            <button type="button" className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
              <ShoppingBag size={16} />
              {t('auth.tabOrders', { count: orders.length })}
            </button>
            <button type="button" className={`tab-btn ${activeTab === 'reservations' ? 'active' : ''}`} onClick={() => setActiveTab('reservations')}>
              <CalendarDays size={16} />
              {t('auth.tabReservations', { count: reservations.length })}
            </button>
          </div>

          {activeTab === 'profile' && (
            <div className="card-elevated" style={{ maxWidth: '680px' }}>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '1.25rem' }}>{t('auth.personalInfo')}</h2>
              <form onSubmit={handleProfileSave}>
                <div className="form-group">
                  <label className="form-label" htmlFor="acc-name">{t('checkout.fullName')}</label>
                  <input id="acc-name" type="text" className="form-input" value={profileForm.fullName} onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="acc-email">{t('auth.email')}</label>
                    <input id="acc-email" type="email" className="form-input" value={user.email} disabled style={{ opacity: 0.65 }} />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="acc-phone">{t('checkout.phone')}</label>
                    <input id="acc-phone" type="tel" className="form-input" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="acc-address">{t('auth.defaultAddress')}</label>
                  <input id="acc-address" type="text" className="form-input" value={profileForm.address} onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })} />
                </div>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} />
                  {t('auth.saveChanges')}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.75rem' }}>{t('auth.yourOrders')}</h2>
                <Link to="/order-history" className="btn btn-outline btn-sm">
                  {t('auth.fullOrderHistory')} <ExternalLink size={14} />
                </Link>
              </div>
              {orders.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                  <p className="text-muted" style={{ marginBottom: '1rem' }}>{t('auth.noOrdersYet')}</p>
                  <Link to="/menu" className="btn btn-primary">{t('home.exploreMenu')}</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {orders.map((order) => (
                    <div key={order.id} className="card">
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.75rem' }}>
                        <div>
                          <strong style={{ color: 'var(--accent-gold-light)', fontFamily: 'monospace' }}>{order.id}</strong>
                          <span className="text-muted" style={{ fontSize: '0.82rem', marginLeft: '0.75rem' }}>
                            {new Date(order.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <span className={`badge ${order.status === 'Completed' ? 'badge-success' : order.status === 'Cancelled' ? 'badge-danger' : 'badge-soft-gold'}`}>
                          {localizeStatus(order.status)}
                        </span>
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.88rem', marginBottom: '0.75rem' }}>
                        {order.items.map((i) => `${localizeProduct(i).name} ×${i.quantity}`).join(' • ')}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-subtle)' }}>{order.paymentStatus}</span>
                        <strong style={{ color: 'var(--cream)' }}>{formatPrice(order.total)}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'reservations' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <h2 style={{ fontSize: '1.75rem' }}>{t('auth.tableReservations')}</h2>
                <Link to="/reservation" className="btn btn-primary btn-sm">{t('auth.bookNewTable')}</Link>
              </div>
              {reservations.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                  <p className="text-muted" style={{ marginBottom: '1rem' }}>{t('auth.noResYet')}</p>
                  <Link to="/reservation" className="btn btn-primary">{t('home.reserveTable')}</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {reservations.map((res) => (
                    <div key={res.id} className="card">
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem' }}>
                            <strong style={{ color: 'var(--accent-gold-light)', fontFamily: 'monospace' }}>{res.id}</strong>
                            <span className={`badge ${res.status === 'Cancelled' ? 'badge-danger' : res.status === 'Confirmed' ? 'badge-success' : 'badge-soft-gold'}`}>
                              {localizeStatus(res.status)}
                            </span>
                          </div>
                          <div style={{ fontWeight: 600, color: 'var(--cream)' }}>
                            {res.tableName} &bull; {res.guests} {t('reservation.guestPlural')}
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.86rem' }}>
                            {res.date} &bull; {res.time}
                            {res.specialRequests ? ` • ${res.specialRequests}` : ''}
                          </div>
                        </div>

                        {res.status === 'Confirmed' && (
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => handleCancelReservation(res.id)}>
                            <XCircle size={15} />
                            {t('auth.cancel')}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Account;
