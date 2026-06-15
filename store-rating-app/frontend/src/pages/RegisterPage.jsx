import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,16}$/;

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name || form.name.length < 20 || form.name.length > 60)
      e.name = 'Name must be between 20 and 60 characters.';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email))
      e.email = 'Please enter a valid email.';
    if (!form.address || form.address.length > 400)
      e.address = 'Address is required and must be under 400 characters.';
    if (!passwordRegex.test(form.password))
      e.password = 'Password must be 8–16 chars, include one uppercase letter and one special character.';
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
      await register(form);
      toast.success('Account created! Welcome aboard.');
      navigate('/user/stores');
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box" style={{ maxWidth: 480 }}>
        <div className="auth-logo">⭐ RateStore</div>
        <p className="auth-tagline">Create your free account to rate stores.</p>

        <form onSubmit={handleSubmit} noValidate>
          {[
            { name: 'name',     label: 'Full Name',       type: 'text',     placeholder: 'Minimum 20 characters required' },
            { name: 'email',    label: 'Email Address',   type: 'email',    placeholder: 'you@example.com' },
            { name: 'address',  label: 'Address',         type: 'text',     placeholder: 'Your full address' },
            { name: 'password', label: 'Password',        type: 'password', placeholder: '8–16 chars, 1 uppercase, 1 special' },
          ].map(({ name, label, type, placeholder }) => (
            <div className="form-group" key={name}>
              <label className="form-label">{label}</label>
              <input
                className={`form-input ${errors[name] ? 'error' : ''}`}
                type={type}
                name={name}
                placeholder={placeholder}
                value={form[name]}
                onChange={handleChange}
              />
              {errors[name] && <span className="form-error">{errors[name]}</span>}
            </div>
          ))}

          <button className="btn btn-primary btn-block" type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p style={{ marginTop: 20, fontSize: '0.88rem', color: 'var(--clr-muted)', textAlign: 'center' }}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
