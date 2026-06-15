import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const navMap = {
  admin: [
    { label: 'Dashboard', path: '/admin/dashboard', icon: '▦' },
    { label: 'Users',     path: '/admin/users',     icon: '👥' },
    { label: 'Stores',    path: '/admin/stores',    icon: '🏪' },
    { label: 'Add User',  path: '/admin/add-user',  icon: '➕' },
    { label: 'Add Store', path: '/admin/add-store', icon: '➕' },
  ],
  user: [
    { label: 'All Stores',       path: '/user/stores',   icon: '🏪' },
    { label: 'Change Password',  path: '/user/password', icon: '🔒' },
  ],
  store_owner: [
    { label: 'My Dashboard',     path: '/owner/dashboard', icon: '▦' },
    { label: 'Change Password',  path: '/owner/password',  icon: '🔒' },
  ],
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const links = navMap[user?.role] || [];

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully.');
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">⭐ RateStore</div>
      {links.map((link) => (
        <button
          key={link.path}
          className={`sidebar-link ${location.pathname === link.path ? 'active' : ''}`}
          onClick={() => navigate(link.path)}
        >
          <span>{link.icon}</span>
          {link.label}
        </button>
      ))}
      <button className="sidebar-link logout" onClick={handleLogout} style={{ marginTop: 'auto' }}>
        🚪 Logout
      </button>
    </aside>
  );
};

export default Sidebar;
