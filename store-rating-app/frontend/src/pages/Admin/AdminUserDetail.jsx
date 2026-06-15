import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import StarRating from '../../components/Common/StarRating';

const roleBadge = { admin: 'badge-admin', user: 'badge-user', store_owner: 'badge-owner' };
const roleLabel = { admin: 'Admin', user: 'User', store_owner: 'Store Owner' };

const AdminUserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/admin/users/${id}`)
      .then((res) => setData(res.data))
      .catch(() => toast.error('Failed to load user details.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner" />;
  if (!data) return <p>User not found.</p>;

  const { user, avgRating } = data;

  return (
    <div>
      <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 20 }}>
        ← Back
      </button>
      <h1 className="page-title">User Details</h1>

      <div className="card" style={{ maxWidth: 520 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: 'Name',    value: user.name },
            { label: 'Email',   value: user.email },
            { label: 'Address', value: user.address },
          ].map(({ label, value }) => (
            <div key={label}>
              <p style={{ fontSize: '0.78rem', color: 'var(--clr-muted)', marginBottom: 4 }}>{label}</p>
              <p style={{ fontWeight: 500 }}>{value}</p>
            </div>
          ))}

          <div>
            <p style={{ fontSize: '0.78rem', color: 'var(--clr-muted)', marginBottom: 4 }}>Role</p>
            <span className={`badge ${roleBadge[user.role]}`}>{roleLabel[user.role]}</span>
          </div>

          {user.role === 'store_owner' && (
            <div>
              <p style={{ fontSize: '0.78rem', color: 'var(--clr-muted)', marginBottom: 4 }}>Store Average Rating</p>
              {avgRating ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <StarRating value={Math.round(avgRating)} readOnly />
                  <span style={{ fontWeight: 700, color: 'var(--clr-warn)' }}>{avgRating}</span>
                </div>
              ) : (
                <span style={{ color: 'var(--clr-muted)' }}>No ratings yet</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminUserDetail;
