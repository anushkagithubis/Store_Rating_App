import React, { useEffect, useState, useCallback } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import StarRating from '../../components/Common/StarRating';

const AdminStores = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [sort, setSort] = useState({ field: 'name', order: 'ASC' });
  const [loading, setLoading] = useState(true);

  const fetchStores = useCallback(() => {
    setLoading(true);
    api.get('/admin/stores', { params: { ...filters, sortBy: sort.field, order: sort.order } })
      .then((res) => setStores(res.data.stores))
      .catch(() => toast.error('Failed to fetch stores.'))
      .finally(() => setLoading(false));
  }, [filters, sort]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const toggleSort = (field) =>
    setSort((prev) => ({ field, order: prev.field === field && prev.order === 'ASC' ? 'DESC' : 'ASC' }));

  const sortIcon = (field) => sort.field === field ? (sort.order === 'ASC' ? ' ▲' : ' ▼') : '';

  return (
    <div>
      <h1 className="page-title">Stores</h1>
      <p className="page-sub">All stores registered on the platform.</p>

      <div className="search-row">
        {['name', 'address'].map((key) => (
          <input
            key={key}
            className="form-input"
            placeholder={`Filter by ${key}`}
            value={filters[key]}
            onChange={(e) => setFilters((p) => ({ ...p, [key]: e.target.value }))}
          />
        ))}
        <button className="btn btn-primary btn-sm" onClick={fetchStores}>Search</button>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : stores.length === 0 ? (
        <div className="empty-state">No stores found.</div>
      ) : (
        <div className="table-wrap card" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                {['name', 'email', 'address'].map((col) => (
                  <th key={col} onClick={() => toggleSort(col)}>
                    {col.charAt(0).toUpperCase() + col.slice(1)}{sortIcon(col)}
                  </th>
                ))}
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((s) => (
                <tr key={s.id}>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td>{s.email}</td>
                  <td style={{ maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.address}</td>
                  <td>
                    {s.avgRating ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <StarRating value={Math.round(s.avgRating)} readOnly size="sm" />
                        <span style={{ color: 'var(--clr-warn)', fontWeight: 600 }}>{s.avgRating}</span>
                        <span style={{ color: 'var(--clr-muted)', fontSize: '0.78rem' }}>({s.totalRatings})</span>
                      </span>
                    ) : (
                      <span style={{ color: 'var(--clr-muted)', fontSize: '0.82rem' }}>No ratings yet</span>
                    )}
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

export default AdminStores;
