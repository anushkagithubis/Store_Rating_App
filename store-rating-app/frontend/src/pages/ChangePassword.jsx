import React, { useState } from 'react';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;

const ChangePassword = () => {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.currentPassword) e.currentPassword = 'Current password is required.';
    if (!passwordRegex.test(form.newPassword))
      e.newPassword = 'New password: 8–16 chars, 1 uppercase, 1 special character.';
    if (form.newPassword !== form.confirmPassword)
      e.confirmPassword = 'Passwords do not match.';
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
      await api.patch('/auth/password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      toast.success('Password updated successfully.');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Password update failed.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'currentPassword',  label: 'Current Password',      ph: 'Enter your current password' },
    { name: 'newPassword',      label: 'New Password',           ph: '8–16 chars, 1 uppercase, 1 special' },
    { name: 'confirmPassword',  label: 'Confirm New Password',   ph: 'Repeat the new password' },
  ];

  return (
    <div>
      <h1 className="page-title">Change Password</h1>
      <p className="page-sub">Keep your account secure by updating your password regularly.</p>

      <div className="card" style={{ maxWidth: 440 }}>
        <form onSubmit={handleSubmit} noValidate>
          {fields.map(({ name, label, ph }) => (
            <div className="form-group" key={name}>
              <label className="form-label">{label}</label>
              <input
                className={`form-input ${errors[name] ? 'error' : ''}`}
                type="password"
                name={name}
                placeholder={ph}
                value={form[name]}
                onChange={handleChange}
                autoComplete="off"
              />
              {errors[name] && <span className="form-error">{errors[name]}</span>}
            </div>
          ))}

          <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
            {loading ? 'Updating…' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
