import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import StarRating from '../../components/Common/StarRating';

const OwnerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState({ field: 'name', order: 'ASC' });

  useEffect(() => {
    api.get('/owner/dashboard')
      .then((res) => setData(res.data))
      .catch(() => toast.error('Failed to load your dashboard.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" />;
  if (!data) return <p style={{ color: 'var(--clr-muted)' }}>No store data available.</p>;

  const { store, avgRating, totalRatings, raters } = data;

  const sortedRaters = [...raters].sort((a, b) => {
    const av = a[sort.field] ?? '';
    const bv = b[sort.field] ?? '';
    const cmp = String(av).localeCompare(String(bv));
    return sort.order === 'ASC' ? cmp : -cmp;
  });

  const toggleSort = (field) =>
    setSort((prev) => ({ field, order: prev.field === field && prev.order === 'ASC' ? 'DESC' : 'ASC' }));

  const sortIcon = (field) => sort.field === field ? (sort.order === 'ASC' ? ' ▲' : ' ▼') : '';

  return (
    <div>
      <h1 className="page-title">{store.name}</h1>
      <p className="page-sub" style={{ marginBottom: 20 }}>{store.address}</p>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Average Rating</span>
          <span className="stat-value" style={{ color: 'var(--clr-warn)' }}>
            {avgRating ?? '–'}
          </span>
          {avgRating && <StarRating value={Math.round(avgRating)} readOnly size="sm" />}
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Ratings</span>
          <span className="stat-value">{totalRatings}</span>
        </div>
      </div>

      <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '24px 0 12px' }}>
        Customers Who Rated Your Store
      </h2>

      {raters.length === 0 ? (
        <div className="empty-state">
          <span style={{ fontSize: '2rem' }}>⭐</span>
          <p>No one has rated your store yet. Share your store link to get started!</p>
        </div>
      ) : (
        <div className="table-wrap card" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                {[
                  { key: 'name',    label: 'Customer Name' },
                  { key: 'email',   label: 'Email' },
                  { key: 'score',   label: 'Rating' },
                  { key: 'ratedAt', label: 'Date' },
                ].map(({ key, label }) => (
                  <th key={key} onClick={() => toggleSort(key)}>
                    {label}{sortIcon(key)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedRaters.map((r) => (
                <tr key={r.userId}>
                  <td style={{ fontWeight: 500 }}>{r.name}</td>
                  <td>{r.email}</td>
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <StarRating value={r.score} readOnly size="sm" />
                      <span style={{ color: 'var(--clr-warn)', fontWeight: 700 }}>{r.score}</span>
                    </span>
                  </td>
                  <td style={{ color: 'var(--clr-muted)', fontSize: '0.82rem' }}>
                    {new Date(r.ratedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
