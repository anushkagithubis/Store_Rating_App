import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AdminAddStore = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name || form.name.length < 20 || form.name.length > 60) e.name = 'Store name: 20–60 characters.';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required.';
    if (!form.address || form.address.length > 400) e.address = 'Address required (max 400 chars).';
    return e;
  };

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const payload = { ...form };
      if (!payload.owner_id) delete payload.owner_id;
      await api.post('/admin/stores', payload);
      toast.success('Store created successfully.');
      navigate('/admin/stores');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create store.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 20 }}>← Back</button>
      <h1 className="page-title">Add New Store</h1>
      <p className="page-sub">Register a new store on the platform.</p>

      <div className="card" style={{ maxWidth: 500 }}>
        <form onSubmit={handleSubmit} noValidate>
          {[
            { name: 'name',    label: 'Store Name', type: 'text',  ph: 'Min 20 characters' },
            { name: 'email',   label: 'Store Email', type: 'email', ph: 'store@example.com' },
            { name: 'address', label: 'Address',     type: 'text',  ph: 'Full store address' },
          ].map(({ name, label, type, ph }) => (
            <div className="form-group" key={name}>
              <label className="form-label">{label}</label>
              <input
                className={`form-input ${errors[name] ? 'error' : ''}`}
                type={type}
                name={name}
                placeholder={ph}
                value={form[name]}
                onChange={handleChange}
              />
              {errors[name] && <span className="form-error">{errors[name]}</span>}
            </div>
          ))}

          <div className="form-group">
            <label className="form-label">Owner User ID (optional)</label>
            <input
              className="form-input"
              type="number"
              name="owner_id"
              placeholder="Enter user ID of the store owner"
              value={form.owner_id}
              onChange={handleChange}
            />
          </div>

          <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
            {loading ? 'Creating…' : 'Create Store'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminAddStore;
