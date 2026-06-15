import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const roleBadge = { admin: 'badge-admin', user: 'badge-user', store_owner: 'badge-owner' };
const roleLabel = { admin: 'Admin', user: 'User', store_owner: 'Store Owner' };

const AdminUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [sort, setSort] = useState({ field: 'name', order: 'ASC' });
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(() => {
    setLoading(true);
    const params = { ...filters, sortBy: sort.field, order: sort.order };
    api.get('/admin/users', { params })
      .then((res) => setUsers(res.data.users))
      .catch(() => toast.error('Could not load users.'))
      .finally(() => setLoading(false));
  }, [filters, sort]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const toggleSort = (field) => {
    setSort((prev) => ({
      field,
      order: prev.field === field && prev.order === 'ASC' ? 'DESC' : 'ASC',
    }));
  };

  const sortIcon = (field) => sort.field === field ? (sort.order === 'ASC' ? ' ▲' : ' ▼') : '';

  return (
    <div>
      <h1 className="page-title">Users</h1>
      <p className="page-sub">All registered platform users.</p>

      <div className="search-row">
        {['name', 'email', 'address'].map((key) => (
          <input
            key={key}
            className="form-input"
            placeholder={`Filter by ${key}`}
            value={filters[key]}
            onChange={(e) => setFilters((p) => ({ ...p, [key]: e.target.value }))}
          />
        ))}
        <select
          className="form-input"
          style={{ maxWidth: 160 }}
          value={filters.role}
          onChange={(e) => setFilters((p) => ({ ...p, role: e.target.value }))}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="store_owner">Store Owner</option>
        </select>
        <button className="btn btn-primary btn-sm" onClick={fetchUsers}>Search</button>
      </div>

      {loading ? (
        <div className="spinner" />
      ) : users.length === 0 ? (
        <div className="empty-state">No users match your filters.</div>
      ) : (
        <div className="table-wrap card" style={{ padding: 0 }}>
          <table>
            <thead>
              <tr>
                {['name', 'email', 'address', 'role'].map((col) => (
                  <th key={col} onClick={() => toggleSort(col)}>
                    {col.charAt(0).toUpperCase() + col.slice(1)}{sortIcon(col)}
                  </th>
                ))}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.address}</td>
                  <td>
                    <span className={`badge ${roleBadge[u.role]}`}>{roleLabel[u.role]}</span>
                  </td>
                  <td>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => navigate(`/admin/users/${u.id}`)}
                    >
                      View
                    </button>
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

export default AdminUsers;
