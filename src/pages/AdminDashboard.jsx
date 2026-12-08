import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  UtensilsCrossed,
  ShoppingBag,
  CalendarDays,
  Plus,
  Pencil,
  Trash2,
  ShieldAlert,
  TrendingUp,
  RotateCcw,
  X
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES } from '../data/categories';
import { getOrders, updateOrderStatus, ORDER_STATUSES } from '../services/orderService';
import {
  getReservations,
  updateReservationStatus,
  deleteReservation,
  RESERVATION_STATUSES
} from '../services/reservationService';
import fallbackImg from '../assets/images/interior-lounge.jpg';

const EMPTY_PRODUCT_FORM = {
  name: '',
  category: 'Coffee',
  price: 45000,
  originalPrice: '',
  discountPercent: 0,
  description: '',
  servingSize: '250 ml',
  prepTime: '5 min',
  image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80',
  featured: false
};

const AdminDashboard = () => {
  const { products, addProduct, updateProduct, deleteProduct, resetProducts, addToast } = useCart();
  const { t, formatPrice, localizeProduct, localizeCategory, localizeStatus } = useLanguage();

  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState(() => getOrders());
  const [reservations, setReservations] = useState(() => getReservations());
  const [productSearch, setProductSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
  const [formError, setFormError] = useState('');

  const revenueStats = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = validOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
    const avgOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;
    return {
      totalOrders: orders.length,
      totalReservations: reservations.length,
      totalRevenue,
      avgOrderValue
    };
  }, [orders, reservations]);

  const categoryBreakdown = useMemo(() => {
    const map = {};
    CATEGORIES.filter((c) => c.id !== 'all').forEach((c) => {
      map[c.id] = 0;
    });
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!productSearch.trim()) return products;
    const q = productSearch.trim().toLowerCase();
    return products.filter((p) => {
      const loc = localizeProduct(p);
      return (
        p.name.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [products, productSearch, localizeProduct]);

  const openAddModal = () => {
    setEditingId(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    setProductForm({
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice || '',
      discountPercent: product.discountPercent || 0,
      description: product.description,
      servingSize: product.servingSize || '',
      prepTime: product.prepTime || '',
      image: product.image || '',
      featured: Boolean(product.featured)
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!productForm.name.trim()) {
      setFormError('Product name is required.');
      return;
    }
    const priceNum = Number(productForm.price);
    if (!priceNum || priceNum <= 0) {
      setFormError('Please enter a valid price in UZS.');
      return;
    }
    if (!productForm.description.trim()) {
      setFormError('Description is required.');
      return;
    }

    const origNum = productForm.originalPrice ? Number(productForm.originalPrice) : null;
    const discountNum =
      origNum && origNum > priceNum
        ? Math.round(((origNum - priceNum) / origNum) * 100)
        : Number(productForm.discountPercent) || 0;

    const payload = {
      name: productForm.name.trim(),
      category: productForm.category,
      price: priceNum,
      originalPrice: origNum && origNum > priceNum ? origNum : null,
      discountPercent: discountNum,
      description: productForm.description.trim(),
      servingSize: productForm.servingSize.trim() || 'Standard portion',
      prepTime: productForm.prepTime.trim() || '10 min',
      image: productForm.image.trim() || fallbackImg,
      featured: Boolean(productForm.featured)
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  const handleOrderStatusChange = (orderId, status) => {
    const updated = updateOrderStatus(orderId, status);
    setOrders(updated);
    addToast(`${orderId} → ${localizeStatus(status)}`, 'success');
  };

  const handleReservationStatusChange = (resId, status) => {
    const updated = updateReservationStatus(resId, status);
    setReservations(updated);
    addToast(`${resId} → ${localizeStatus(status)}`, 'success');
  };

  const handleDeleteReservation = (resId) => {
    const updated = deleteReservation(resId);
    setReservations(updated);
    addToast(`${resId}`, 'info');
  };

  const maxCatCount = Math.max(...categoryBreakdown.map(([, count]) => count), 1);

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">{t('admin.eyebrow')}</span>
          <h1>{t('admin.title')}</h1>
          <p>{t('admin.desc')}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-8)' }}>
        <div className="container">
          <div className="notice-banner" style={{ marginBottom: 'var(--space-8)' }}>
            <ShieldAlert size={20} />
            <div>{t('admin.demoNotice')}</div>
          </div>

          <div className="tabs-bar">
            <button type="button" className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
              <LayoutDashboard size={16} />
              {t('admin.tabOverview')}
            </button>
            <button type="button" className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`} onClick={() => setActiveTab('products')}>
              <UtensilsCrossed size={16} />
              {t('admin.tabProducts', { count: products.length })}
            </button>
            <button type="button" className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
              <ShoppingBag size={16} />
              {t('admin.tabOrders', { count: orders.length })}
            </button>
            <button type="button" className={`tab-btn ${activeTab === 'reservations' ? 'active' : ''}`} onClick={() => setActiveTab('reservations')}>
              <CalendarDays size={16} />
              {t('admin.tabReservations', { count: reservations.length })}
            </button>
          </div>

          {activeTab === 'overview' && (
            <>
              <div className="kpi-grid">
                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                    <span className="form-label">{t('admin.kpiRevenue')}</span>
                    <TrendingUp size={18} className="text-gold" />
                  </div>
                  <div style={{ fontSize: '1.65rem', fontWeight: 700, color: 'var(--accent-gold-light)' }}>
                    {formatPrice(revenueStats.totalRevenue)}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '0.3rem' }}>
                    {t('admin.kpiAvgOrder', { amount: formatPrice(revenueStats.avgOrderValue) })}
                  </div>
                </div>

                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                    <span className="form-label">{t('admin.kpiOrders')}</span>
                    <ShoppingBag size={18} className="text-gold" />
                  </div>
                  <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--cream)' }}>
                    {revenueStats.totalOrders}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '0.3rem' }}>{t('admin.kpiOrdersSub')}</div>
                </div>

                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                    <span className="form-label">{t('admin.kpiRes')}</span>
                    <CalendarDays size={18} className="text-gold" />
                  </div>
                  <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--cream)' }}>
                    {revenueStats.totalReservations}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '0.3rem' }}>{t('admin.kpiResSub')}</div>
                </div>

                <div className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                    <span className="form-label">{t('admin.kpiCatalog')}</span>
                    <UtensilsCrossed size={18} className="text-gold" />
                  </div>
                  <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--cream)' }}>{products.length}</div>
                  <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '0.3rem' }}>{t('admin.kpiCatalogSub')}</div>
                </div>
              </div>

              <div className="two-col-layout">
                <div className="card-elevated">
                  <h3 style={{ fontSize: '1.55rem', marginBottom: '1.25rem' }}>{t('admin.catDist')}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {categoryBreakdown.map(([cat, count]) => (
                      <div key={cat}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                          <span style={{ color: 'var(--cream)' }}>{localizeCategory(cat, cat).name}</span>
                          <span className="text-gold" style={{ fontWeight: 600 }}>
                            {count} {t('admin.itemsWord')}
                          </span>
                        </div>
                        <div style={{ height: '8px', borderRadius: '99px', backgroundColor: 'var(--bg-primary-deep)', overflow: 'hidden' }}>
                          <div style={{ width: `${Math.round((count / maxCatCount) * 100)}%`, height: '100%', backgroundColor: 'var(--accent-gold)', borderRadius: '99px' }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-elevated">
                  <h3 style={{ fontSize: '1.55rem', marginBottom: '1.25rem' }}>{t('admin.recentActivity')}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    {orders.slice(0, 4).map((o) => (
                      <div key={o.id} style={{ paddingBottom: '0.85rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--cream)' }}>
                            {o.id} &bull; {o.customer?.fullName}
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                            {o.items.length} {t('admin.itemsWord')} &bull; {localizeStatus(o.status)}
                          </div>
                        </div>
                        <strong style={{ color: 'var(--accent-gold-light)', fontSize: '0.88rem' }}>
                          {formatPrice(o.total)}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'products' && (
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ maxWidth: '340px' }}
                  placeholder={t('admin.filterProducts')}
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                />
                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={resetProducts}>
                    <RotateCcw size={15} />
                    {t('admin.resetDefaults')}
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={openAddModal}>
                    <Plus size={16} />
                    {t('admin.addProduct')}
                  </button>
                </div>
              </div>

              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>{t('admin.thProduct')}</th>
                      <th>{t('admin.thCategory')}</th>
                      <th>{t('admin.thPrice')}</th>
                      <th>{t('admin.thOffer')}</th>
                      <th>{t('admin.thActions')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p) => {
                      const loc = localizeProduct(p);
                      return (
                        <tr key={p.id}>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                              <img
                                src={p.image || fallbackImg}
                                alt={loc.name}
                                style={{ width: 44, height: 44, borderRadius: '8px', objectFit: 'cover' }}
                                onError={(e) => { e.currentTarget.src = fallbackImg; }}
                              />
                              <div>
                                <div style={{ fontWeight: 600, color: 'var(--cream)' }}>{loc.name}</div>
                                <div className="text-muted" style={{ fontSize: '0.78rem' }}>{p.servingSize}</div>
                              </div>
                            </div>
                          </td>
                          <td><span className="badge badge-soft-gold">{localizeCategory(p.category, p.category).name}</span></td>
                          <td style={{ fontWeight: 600, color: 'var(--accent-gold-light)' }}>{formatPrice(p.price)}</td>
                          <td>{p.discountPercent > 0 ? <span className="badge badge-gold">-{p.discountPercent}%</span> : <span className="text-muted">—</span>}</td>
                          <td>
                            <div style={{ display: 'flex', gap: '0.45rem' }}>
                              <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEditModal(p)}>
                                <Pencil size={14} />
                                {t('admin.edit')}
                              </button>
                              <button type="button" className="btn btn-danger btn-sm" onClick={() => deleteProduct(p.id)}>
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{t('admin.thOrderId')}</th>
                    <th>{t('admin.thCustomer')}</th>
                    <th>{t('admin.thItems')}</th>
                    <th>{t('admin.thFulfillment')}</th>
                    <th>{t('admin.thTotal')}</th>
                    <th>{t('admin.thStatus')}</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td style={{ fontFamily: 'monospace', color: 'var(--accent-gold-light)', fontWeight: 600 }}>{order.id}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{order.customer?.fullName}</div>
                        <div className="text-muted" style={{ fontSize: '0.78rem' }}>{order.customer?.phone}</div>
                      </td>
                      <td style={{ maxWidth: '240px' }}>
                        <div style={{ fontSize: '0.82rem', color: 'var(--cream-soft)' }}>
                          {order.items.map((i) => `${localizeProduct(i).name} ×${i.quantity}`).join(', ')}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontSize: '0.85rem' }}>
                          {order.deliveryMethod === 'pickup' ? t('orderSuccess.pickupLabel') : t('orderSuccess.deliveryLabel')}
                        </div>
                        <div className="text-muted" style={{ fontSize: '0.76rem' }}>{order.paymentStatus}</div>
                      </td>
                      <td style={{ fontWeight: 700, color: 'var(--accent-gold-light)' }}>{formatPrice(order.total)}</td>
                      <td>
                        <select
                          className="form-select"
                          style={{ padding: '0.45rem 0.7rem', fontSize: '0.82rem' }}
                          value={order.status}
                          onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>{localizeStatus(st)}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'reservations' && (
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{t('admin.thRefId')}</th>
                    <th>{t('admin.thGuest')}</th>
                    <th>{t('admin.thDateTime')}</th>
                    <th>{t('admin.thTableParty')}</th>
                    <th>{t('admin.thStatus')}</th>
                    <th>{t('admin.thActions')}</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((res) => (
                    <tr key={res.id}>
                      <td style={{ fontFamily: 'monospace', color: 'var(--accent-gold-light)', fontWeight: 600 }}>{res.id}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{res.customerName}</div>
                        <div className="text-muted" style={{ fontSize: '0.78rem' }}>{res.phone}</div>
                      </td>
                      <td>
                        <div>{res.date}</div>
                        <div className="text-gold" style={{ fontSize: '0.82rem', fontWeight: 600 }}>{res.time}</div>
                      </td>
                      <td>
                        <div>{res.tableName}</div>
                        <div className="text-muted" style={{ fontSize: '0.78rem' }}>{res.guests} {t('reservation.guestPlural')}</div>
                      </td>
                      <td>
                        <select
                          className="form-select"
                          style={{ padding: '0.45rem 0.7rem', fontSize: '0.82rem' }}
                          value={res.status}
                          onChange={(e) => handleReservationStatusChange(res.id, e.target.value)}
                        >
                          {RESERVATION_STATUSES.map((st) => (
                            <option key={st} value={st}>{localizeStatus(st)}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteReservation(res.id)}>
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)} role="dialog" aria-modal="true">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.8rem' }}>
                {editingId ? t('admin.editModalTitle') : t('admin.addModalTitle')}
              </h2>
              <button type="button" className="icon-btn" onClick={() => setModalOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            {formError && (
              <div style={{ padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--status-danger-bg)', color: 'var(--status-danger)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                {formError}
              </div>
            )}

            <form onSubmit={handleSaveProduct}>
              <div className="form-group">
                <label className="form-label">{t('admin.thProduct')} *</label>
                <input type="text" className="form-input" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">{t('admin.thCategory')} *</label>
                  <select className="form-select" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}>
                    {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                      <option key={cat.id} value={cat.id}>{localizeCategory(cat.id, cat.name).name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">{t('admin.thPrice')} *</label>
                  <input type="number" min="1000" step="1000" className="form-input" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Original Price</label>
                  <input type="number" min="0" step="1000" className="form-input" value={productForm.originalPrice} onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">{t('product.serving')}</label>
                  <input type="text" className="form-input" value={productForm.servingSize} onChange={(e) => setProductForm({ ...productForm, servingSize: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input type="url" className="form-input" value={productForm.image} onChange={(e) => setProductForm({ ...productForm, image: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea rows={3} className="form-textarea" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>{t('auth.cancel')}</button>
                <button type="submit" className="btn btn-primary">{editingId ? t('admin.saveModal') : t('admin.addModalBtn')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
