import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import {
  CAFE_TABLES,
  AVAILABLE_TIME_SLOTS,
  getBookedTablesForSlot,
  createReservation
} from '../services/reservationService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const getTodayISO = () => new Date().toISOString().split('T')[0];

const ReservationForm = ({ onReservationSuccess }) => {
  const { user } = useAuth();
  const { addToast } = useCart();
  const { t, localizeTable } = useLanguage();

  const [formData, setFormData] = useState({
    customerName: user?.fullName || '',
    phone: user?.phone || '',
    date: getTodayISO(),
    time: '19:30',
    guests: 2,
    tableId: '',
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [confirmedReservation, setConfirmedReservation] = useState(null);

  const bookedTableIds = useMemo(
    () => getBookedTablesForSlot(formData.date, formData.time),
    [formData.date, formData.time, confirmedReservation]
  );

  const handleChange = (field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if ((field === 'date' || field === 'time') && prev.tableId) {
        const newlyBooked = getBookedTablesForSlot(
          field === 'date' ? value : prev.date,
          field === 'time' ? value : prev.time
        );
        if (newlyBooked.includes(prev.tableId)) {
          next.tableId = '';
        }
      }
      return next;
    });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.customerName.trim() || formData.customerName.trim().length < 2) {
      newErrors.customerName = t('reservation.errName');
    }
    const cleanPhone = formData.phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 9) {
      newErrors.phone = t('reservation.errPhone');
    }
    if (!formData.date) {
      newErrors.date = t('reservation.errDate');
    } else if (formData.date < getTodayISO()) {
      newErrors.date = t('reservation.errPastDate');
    }
    if (!formData.time) {
      newErrors.time = t('reservation.errTime');
    }
    if (!formData.tableId) {
      newErrors.tableId = t('reservation.errTable');
    } else {
      const chosenTable = CAFE_TABLES.find((tb) => tb.id === formData.tableId);
      if (chosenTable && Number(formData.guests) > chosenTable.capacity) {
        const loc = localizeTable(chosenTable);
        newErrors.tableId = t('reservation.errCapacity', { table: loc.name, cap: chosenTable.capacity });
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    try {
      const created = createReservation({
        userId: user?.id || 'guest',
        customerName: formData.customerName.trim(),
        phone: formData.phone.trim(),
        date: formData.date,
        time: formData.time,
        guests: Number(formData.guests),
        tableId: formData.tableId,
        specialRequests: formData.specialRequests.trim()
      });
      setConfirmedReservation(created);
      addToast(`${t('reservation.resId')}: ${created.id}`, 'success', t('reservation.confirmedEyebrow'));
      if (onReservationSuccess) onReservationSuccess(created);
    } catch (err) {
      setSubmitError(err.message);
      addToast(err.message, 'error');
    }
  };

  if (confirmedReservation) {
    const matchedTable = CAFE_TABLES.find((tb) => tb.id === confirmedReservation.tableId);
    const displayTableName = matchedTable
      ? localizeTable(matchedTable).name
      : confirmedReservation.tableName;

    return (
      <div className="card-elevated" style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            backgroundColor: 'var(--status-success-bg)',
            border: '1px solid rgba(95, 168, 118, 0.4)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--status-success)',
            marginBottom: '1.25rem'
          }}
        >
          <CheckCircle2 size={36} />
        </div>
        <span className="eyebrow eyebrow-centered">{t('reservation.confirmedEyebrow')}</span>
        <h2 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>
          {t('reservation.confirmedTitle')}
        </h2>
        <p className="text-muted" style={{ marginBottom: '1.75rem' }}>
          {t('reservation.confirmedSub')}
        </p>

        <div
          className="card"
          style={{
            maxWidth: '520px',
            margin: '0 auto 1.75rem',
            textAlign: 'left',
            backgroundColor: 'var(--bg-primary-deep)'
          }}
        >
          <div className="summary-row">
            <span>{t('reservation.resId')}</span>
            <strong style={{ color: 'var(--accent-gold-light)', fontFamily: 'monospace', fontSize: '1rem' }}>
              {confirmedReservation.id}
            </strong>
          </div>
          <div className="summary-row">
            <span>{t('reservation.guestName')}</span>
            <strong style={{ color: 'var(--cream)' }}>{confirmedReservation.customerName}</strong>
          </div>
          <div className="summary-row">
            <span>{t('reservation.dateTime')}</span>
            <strong style={{ color: 'var(--cream)' }}>
              {confirmedReservation.date} &bull; {confirmedReservation.time}
            </strong>
          </div>
          <div className="summary-row">
            <span>{t('reservation.partySize')}</span>
            <strong style={{ color: 'var(--cream)' }}>
              {confirmedReservation.guests} {confirmedReservation.guests === 1 ? t('reservation.guestSingular') : t('reservation.guestPlural')}
            </strong>
          </div>
          <div className="summary-row">
            <span>{t('reservation.reservedTable')}</span>
            <strong style={{ color: 'var(--accent-gold-light)' }}>{displayTableName}</strong>
          </div>
          {confirmedReservation.specialRequests && (
            <div className="summary-row">
              <span>{t('reservation.specialRequests')}</span>
              <span style={{ color: 'var(--cream-soft)' }}>{confirmedReservation.specialRequests}</span>
            </div>
          )}
        </div>

        <button
          type="button"
          className="btn btn-outline"
          onClick={() => {
            setConfirmedReservation(null);
            setFormData((prev) => ({ ...prev, tableId: '', specialRequests: '' }));
          }}
        >
          <RotateCcw size={16} />
          {t('reservation.anotherBtn')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-elevated" noValidate>
      <div style={{ marginBottom: '1.5rem' }}>
        <span className="eyebrow">{t('reservation.conciergeEyebrow')}</span>
        <h2 style={{ fontSize: '2rem' }}>{t('reservation.formTitle')}</h2>
        <p className="text-muted" style={{ fontSize: '0.92rem', marginTop: '0.35rem' }}>
          {t('reservation.formSub')}
        </p>
      </div>

      {submitError && (
        <div
          className="notice-banner"
          style={{
            marginBottom: '1.25rem',
            borderColor: 'rgba(212, 106, 106, 0.45)',
            backgroundColor: 'var(--status-danger-bg)'
          }}
        >
          <AlertCircle size={18} style={{ color: 'var(--status-danger)' }} />
          <span>{submitError}</span>
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="res-name">{t('reservation.fullName')}</label>
          <input
            id="res-name"
            type="text"
            className={`form-input ${errors.customerName ? 'has-error' : ''}`}
            value={formData.customerName}
            onChange={(e) => handleChange('customerName', e.target.value)}
            placeholder="Dilnoza Rakhimova"
          />
          {errors.customerName && <span className="form-error">{errors.customerName}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="res-phone">{t('reservation.phone')}</label>
          <input
            id="res-phone"
            type="tel"
            className={`form-input ${errors.phone ? 'has-error' : ''}`}
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+998 90 123 45 67"
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="res-date">
            <Calendar size={12} style={{ display: 'inline', marginRight: 5 }} />
            {t('reservation.date')}
          </label>
          <input
            id="res-date"
            type="date"
            min={getTodayISO()}
            className={`form-input ${errors.date ? 'has-error' : ''}`}
            value={formData.date}
            onChange={(e) => handleChange('date', e.target.value)}
          />
          {errors.date && <span className="form-error">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="res-guests">
            <Users size={12} style={{ display: 'inline', marginRight: 5 }} />
            {t('reservation.guests')}
          </label>
          <select
            id="res-guests"
            className="form-select"
            value={formData.guests}
            onChange={(e) => handleChange('guests', Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? t('reservation.guestSingular') : t('reservation.guestPlural')}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">
          <Clock size={12} style={{ display: 'inline', marginRight: 5 }} />
          {t('reservation.timeSlot')}
        </label>
        <div className="time-slots-grid">
          {AVAILABLE_TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              className={`time-slot-btn ${formData.time === slot ? 'selected' : ''}`}
              onClick={() => handleChange('time', slot)}
            >
              {slot}
            </button>
          ))}
        </div>
        {errors.time && <span className="form-error">{errors.time}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">{t('reservation.preferredTable')}</label>
        <div className="tables-grid">
          {CAFE_TABLES.map((rawTable) => {
            const table = localizeTable(rawTable);
            const isBooked = bookedTableIds.includes(table.id);
            const tooSmall = Number(formData.guests) > table.capacity;
            const isUnavailable = isBooked || tooSmall;
            const isSelected = formData.tableId === table.id;

            return (
              <button
                key={table.id}
                type="button"
                disabled={isUnavailable}
                onClick={() => handleChange('tableId', table.id)}
                className={`selectable-card ${isSelected ? 'selected' : ''} ${
                  isUnavailable ? 'unavailable' : ''
                }`}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.92rem', color: 'var(--cream)' }}>
                      {table.name}
                    </strong>
                    {isBooked ? (
                      <span className="badge badge-danger">{t('reservation.booked')}</span>
                    ) : tooSmall ? (
                      <span className="badge badge-warning">
                        {t('reservation.maxCap', { cap: table.capacity })}
                      </span>
                    ) : (
                      <span className="badge badge-soft-gold">
                        {t('reservation.upToCap', { cap: table.capacity })}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                    {table.zone} &bull; {table.note}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        {errors.tableId && <span className="form-error">{errors.tableId}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="res-requests">{t('reservation.specialRequests')}</label>
        <textarea
          id="res-requests"
          rows={3}
          className="form-textarea"
          value={formData.specialRequests}
          onChange={(e) => handleChange('specialRequests', e.target.value)}
          placeholder={t('reservation.specialRequestsPh')}
        />
      </div>

      <button type="submit" className="btn btn-primary btn-lg btn-block">
        <Sparkles size={18} />
        {t('reservation.confirmBtn')}
      </button>
    </form>
  );
};

export default ReservationForm;
