/**
 * AROMA ROYALE — Table Reservation Service
 * Prevents duplicate table bookings for the same date & time slot.
 */

const RESERVATIONS_KEY = 'aroma_royale_reservations_v1';

export const CAFE_TABLES = [
  { id: 'T1', name: 'Table 01 — Window Alcove', zone: 'Main Hall', capacity: 2, note: 'Intimate street-view brass booth' },
  { id: 'T2', name: 'Table 02 — Velvet Banquette', zone: 'Main Hall', capacity: 4, note: 'Plush espresso velvet seating' },
  { id: 'T3', name: 'Table 03 — Barista Counter Lounge', zone: 'Espresso Bar', capacity: 2, note: 'Watch our head baristas craft pour-overs' },
  { id: 'T4', name: 'Table 04 — Grand Chandelier Table', zone: 'Center Dining', capacity: 6, note: 'Ideal for family & celebratory dining' },
  { id: 'T5', name: 'Table 05 — Fireside Corner', zone: 'Quiet Lounge', capacity: 4, note: 'Warm candlelit corner table' },
  { id: 'T6', name: 'Table 06 — Royal Private Salon', zone: 'VIP Salon', capacity: 8, note: 'Semi-private walnut-paneled dining alcove' }
];

export const AVAILABLE_TIME_SLOTS = [
  '09:00', '10:30', '12:00', '13:30', '15:00',
  '16:30', '18:00', '19:30', '21:00', '22:00'
];

export const RESERVATION_STATUSES = ['Confirmed', 'Seated', 'Completed', 'Cancelled'];

const SEED_RESERVATIONS = [
  {
    id: 'RES-4910',
    createdAt: '2026-12-03T11:00:00.000Z',
    userId: 'demo-user-01',
    customerName: 'Alisher Karimov',
    phone: '+998 90 123 45 67',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '19:30',
    guests: 2,
    tableId: 'T1',
    tableName: 'Table 01 — Window Alcove',
    specialRequests: 'Anniversary dessert surprise please.',
    status: 'Confirmed'
  }
];

export const getReservations = () => {
  try {
    const raw = localStorage.getItem(RESERVATIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.warn('Error loading reservations:', err);
  }
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(SEED_RESERVATIONS));
  return SEED_RESERVATIONS;
};

export const isTableSlotTaken = (tableId, date, time) => {
  const reservations = getReservations();
  return reservations.some(
    (r) =>
      r.tableId === tableId &&
      r.date === date &&
      r.time === time &&
      r.status !== 'Cancelled'
  );
};

export const getBookedTablesForSlot = (date, time) => {
  if (!date || !time) return [];
  return getReservations()
    .filter((r) => r.date === date && r.time === time && r.status !== 'Cancelled')
    .map((r) => r.tableId);
};

export const createReservation = (payload) => {
  if (isTableSlotTaken(payload.tableId, payload.date, payload.time)) {
    throw new Error(
      'This table is already reserved for the selected date and time. Please select another table or time slot.'
    );
  }

  const tableInfo = CAFE_TABLES.find((t) => t.id === payload.tableId);
  const newReservation = {
    id: `RES-${Math.floor(1000 + Math.random() * 9000)}`,
    createdAt: new Date().toISOString(),
    status: 'Confirmed',
    tableName: tableInfo ? tableInfo.name : payload.tableId,
    ...payload
  };

  const reservations = getReservations();
  const updated = [newReservation, ...reservations];
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(updated));
  return newReservation;
};

export const updateReservationStatus = (reservationId, status) => {
  const reservations = getReservations();
  const updated = reservations.map((res) =>
    res.id === reservationId ? { ...res, status } : res
  );
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(updated));
  return updated;
};

export const deleteReservation = (reservationId) => {
  const reservations = getReservations();
  const updated = reservations.filter((res) => res.id !== reservationId);
  localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(updated));
  return updated;
};
