import React, { useEffect, useState, useCallback } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import StarRating from '../../components/Common/StarRating';

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', address: '' });
  const [sort, setSort] = useState({ field: 'name', order: 'ASC' });
  const [loading, setLoading] = useState(true);
  const [ratingModal, setRatingModal] = useState(null); // { store }
  const [selectedScore, setSelectedScore] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const fetchStores = useCallback(() => {
    setLoading(true);
    api.get('/stores', { params: { ...filters, sortBy: sort.field, order: sort.order } })
      .then((res) => setStores(res.data.stores))
      .catch(() => toast.error('Could not load stores.'))
      .finally(() => setLoading(false));
  }, [filters, sort]);

  useEffect(() => { fetchStores(); }, [fetchStores]);

  const openRatingModal = (store) => {
    setRatingModal(store);
    setSelectedScore(store.myRating || 0);
  };

  const closeModal = () => { setRatingModal(null); setSelectedScore(0); };

  const handleRatingSubmit = async () => {
    if (!selectedScore) { toast.error('Please select a star rating.'); return; }
    setSubmitting(true);
    try {
      await api.post('/stores/rate', { store_id: ratingModal.id, score: selectedScore });
      toast.success(ratingModal.myRating ? 'Rating updated!' : 'Rating submitted!');
      closeModal();
      fetchStores();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit rating.');
    } finally {
      setSubmitting(false);
    }
  };

  const toggleSort = (field) =>
    setSort((prev) => ({ field, order: prev.field === field && prev.order === 'ASC' ? 'DESC' : 'ASC' }));

  const sortIcon = (field) => sort.field === field ? (sort.order === 'ASC' ? ' ▲' : ' ▼') : '';

  return (
    <div>
      <h1 className="page-title">Browse Stores</h1>
      <p className="page-sub">Discover stores and share your experience.</p>

      <div className="search-row">
        {['name', 'address'].map((key) => (
          <input
            key={key}
            className="form-input"
            placeholder={`Search by ${key}`}
            value={filters[key]}
            onChange={(e) => setFilters((p) => ({ ...p, [key]: e.target.value }))}
          />
        ))}
        <button className="btn btn-primary btn-sm" onClick={fetchStores}>Search</button>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : stores.length === 0 ? (
        <div className="empty-state">
          <span style={{ fontSize: '2rem' }}>🏪</span>
          <p>No stores found matching your search.</p>
        </div>
      ) : (
        <div className="table-wrap card" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                {['name', 'address'].map((col) => (
                  <th key={col} onClick={() => toggleSort(col)}>
                    {col.charAt(0).toUpperCase() + col.slice(1)}{sortIcon(col)}
                  </th>
                ))}
                <th>Overall Rating</th>
                <th>Your Rating</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((store) => (
                <tr key={store.id}>
                  <td style={{ fontWeight: 600 }}>{store.name}</td>
                  <td>{store.address}</td>
                  <td>
                    {store.avgRating ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <StarRating value={Math.round(store.avgRating)} readOnly size="sm" />
                        <span style={{ color: 'var(--clr-warn)', fontWeight: 700 }}>{store.avgRating}</span>
                        <span style={{ color: 'var(--clr-muted)', fontSize: '0.75rem' }}>({store.totalRatings})</span>
                      </span>
                    ) : (
                      <span style={{ color: 'var(--clr-muted)', fontSize: '0.82rem' }}>Not rated yet</span>
                    )}
                  </td>
                  <td>
                    {store.myRating ? (
                      <StarRating value={store.myRating} readOnly size="sm" />
                    ) : (
                      <span style={{ color: 'var(--clr-muted)', fontSize: '0.82rem' }}>—</span>
                    )}
                  </td>
                  <td>
                    <button className="btn btn-primary btn-sm" onClick={() => openRatingModal(store)}>
                      {store.myRating ? 'Modify Rating' : 'Rate Store'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {ratingModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">Rate "{ratingModal.name}"</h2>
            <p style={{ color: 'var(--clr-muted)', fontSize: '0.88rem', marginBottom: 20 }}>
              {ratingModal.myRating ? 'Update your existing rating.' : 'Share your experience with this store.'}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
              <StarRating value={selectedScore} onChange={setSelectedScore} size="lg" />
            </div>
            {selectedScore > 0 && (
              <p style={{ textAlign: 'center', color: 'var(--clr-muted)', fontSize: '0.85rem', marginBottom: 8 }}>
                You selected: <strong style={{ color: 'var(--clr-warn)' }}>{selectedScore} star{selectedScore > 1 ? 's' : ''}</strong>
              </p>
            )}
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={closeModal}>Cancel</button>
              <button className="btn btn-primary" onClick={handleRatingSubmit} disabled={submitting || !selectedScore}>
                {submitting ? 'Submitting…' : 'Submit Rating'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserStores;
