import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/Common/ProtectedRoute';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminUsers from './pages/Admin/AdminUsers';
import AdminUserDetail from './pages/Admin/AdminUserDetail';
import AdminStores from './pages/Admin/AdminStores';
import AdminAddUser from './pages/Admin/AdminAddUser';
import AdminAddStore from './pages/Admin/AdminAddStore';
import UserStores from './pages/User/UserStores';
import OwnerDashboard from './pages/Owner/OwnerDashboard';
import ChangePassword from './pages/ChangePassword';

import './styles/global.css';

const RootRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
  if (user.role === 'store_owner') return <Navigate to="/owner/dashboard" replace />;
  return <Navigate to="/user/stores" replace />;
};

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#21253a', color: '#e8eaf0', border: '1px solid #2e3350' },
        }}
      />
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Admin routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminUsers /></ProtectedRoute>
        } />
        <Route path="/admin/users/:id" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminUserDetail /></ProtectedRoute>
        } />
        <Route path="/admin/stores" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminStores /></ProtectedRoute>
        } />
        <Route path="/admin/add-user" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminAddUser /></ProtectedRoute>
        } />
        <Route path="/admin/add-store" element={
          <ProtectedRoute allowedRoles={['admin']}><AdminAddStore /></ProtectedRoute>
        } />

        {/* Normal user routes */}
        <Route path="/user/stores" element={
          <ProtectedRoute allowedRoles={['user']}><UserStores /></ProtectedRoute>
        } />
        <Route path="/user/password" element={
          <ProtectedRoute allowedRoles={['user']}><ChangePassword /></ProtectedRoute>
        } />

        {/* Store owner routes */}
        <Route path="/owner/dashboard" element={
          <ProtectedRoute allowedRoles={['store_owner']}><OwnerDashboard /></ProtectedRoute>
        } />
        <Route path="/owner/password" element={
          <ProtectedRoute allowedRoles={['store_owner']}><ChangePassword /></ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
