import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdPets, MdDashboard, MdAdminPanelSettings, MdLogout, MdLogin } from 'react-icons/md';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav style={{
      padding: '1.25rem 0',
      background: 'white',
      borderBottom: '1px solid rgba(109, 40, 217, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(10px)',
      background: 'rgba(255, 255, 255, 0.8)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link to="/" style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          color: 'var(--primary-purple)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <MdPets size={32} />
          <span>MangoAdopt</span>
        </Link>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/" style={{ fontWeight: '500', transition: 'color 0.2s' }} className="nav-link">Find Pets</Link>
          
          {token ? (
            <>
              {role === 'admin' ? (
                <Link to="/admin" style={{ fontWeight: '500' }} className="nav-link">Admin Panel</Link>
              ) : (
                <Link to="/dashboard" style={{ fontWeight: '500' }} className="nav-link">My Dashboard</Link>
              )}
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                <MdLogout /> Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link to="/login" className="nav-link" style={{ fontWeight: '500' }}>Login</Link>
              <Link to="/register" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>
                Join Us
              </Link>
            </div>
          )}
        </div>
      </div>
      <style>{`
        .nav-link {
          color: var(--text-light);
          position: relative;
        }
        .nav-link:hover {
          color: var(--primary-purple);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: var(--primary-purple);
          transition: width 0.3s;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
