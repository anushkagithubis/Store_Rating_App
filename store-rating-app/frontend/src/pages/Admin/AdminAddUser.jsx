import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;

const AdminAddUser = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'user' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name || form.name.length < 20 || form.name.length > 60) e.name = 'Name: 20–60 characters.';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required.';
    if (!form.address || form.address.length > 400) e.address = 'Address required (max 400 chars).';
    if (!passwordRegex.test(form.password)) e.password = 'Password: 8–16 chars, 1 uppercase, 1 special character.';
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
      await api.post('/admin/users', form);
      toast.success('User created successfully.');
      navigate('/admin/users');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create user.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 20 }}>← Back</button>
      <h1 className="page-title">Add New User</h1>
      <p className="page-sub">Fill in the details to create a new platform user.</p>

      <div className="card" style={{ maxWidth: 500 }}>
        <form onSubmit={handleSubmit} noValidate>
          {[
            { name: 'name',     label: 'Full Name',     type: 'text',     ph: 'Min 20 characters' },
            { name: 'email',    label: 'Email',         type: 'email',    ph: 'user@example.com' },
            { name: 'password', label: 'Password',      type: 'password', ph: '8–16 chars, 1 uppercase, 1 special' },
            { name: 'address',  label: 'Address',       type: 'text',     ph: 'Full address' },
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
            <label className="form-label">Role</label>
            <select className="form-input" name="role" value={form.role} onChange={handleChange}>
              <option value="user">Normal User</option>
              <option value="admin">Admin</option>
              <option value="store_owner">Store Owner</option>
            </select>
          </div>

          <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
            {loading ? 'Creating…' : 'Create User'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminAddUser;
