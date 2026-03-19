import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Pets from './pages/Pets';
import PetDetails from './pages/PetDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';

// Protected Route for any logged-in user
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

// Admin Route for users with role: 'admin'
const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  return token && role === 'admin' ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: '1' }}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Pets />} />
            <Route path="/pets/:id" element={<PetDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* User Dashboard - Protected */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />

            {/* Admin Dashboard - Admin Only */}
            <Route 
              path="/admin" 
              element={
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              } 
            />
            
            {/* Catch-all - Redirect to Home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
        
        <footer style={{ 
          padding: '4rem 0', 
          backgroundColor: 'var(--text-dark)', 
          color: 'var(--white)', 
          marginTop: 'auto',
          textAlign: 'center'
        }}>
          <div className="container">
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>MangoAdopt 🐾</h3>
            <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>© 2026 MangoAdopt - Making adoption easy and fun.</p>
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
              <a href="#" style={{ opacity: 0.6 }}>Privacy Policy</a>
              <a href="#" style={{ opacity: 0.6 }}>Terms of Service</a>
              <a href="#" style={{ opacity: 0.6 }}>Help Center</a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
