import React, { useEffect, useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then((res) => setStats(res.data))
      .catch(() => toast.error('Failed to load dashboard data.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" />;

  return (
    <div>
      <h1 className="page-title">Admin Dashboard</h1>
      <p className="page-sub">Platform overview at a glance.</p>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Total Users</span>
          <span className="stat-value">{stats?.totalUsers ?? '–'}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Stores</span>
          <span className="stat-value">{stats?.totalStores ?? '–'}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Total Ratings</span>
          <span className="stat-value">{stats?.totalRatings ?? '–'}</span>
        </div>
      </div>

      <div className="card" style={{ marginTop: 8 }}>
        <p style={{ color: 'var(--clr-muted)', fontSize: '0.9rem' }}>
          Use the sidebar to manage users, stores, and more.
        </p>
      </div>
    </div>
  );
};

export default AdminDashboard;
