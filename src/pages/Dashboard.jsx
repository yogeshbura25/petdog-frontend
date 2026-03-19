import React, { useState, useEffect } from 'react';
import API from '../api/axiosInstance';
import { MdCheckCircle, MdCancel, MdAccessTime, MdPets } from 'react-icons/md';

const Dashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchMyApplications = async () => {
      try {
        const { data } = await API.get('/adoptions/my');
        setApplications(data);
      } catch (err) {
        console.error('Error fetching applications:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyApplications();
  }, []);

  const getStatusBadge = (status) => {
    if (status === 'approved') return <span className="badge badge-approved"><MdCheckCircle /> Approved</span>;
    if (status === 'rejected') return <span className="badge badge-rejected"><MdCancel /> Rejected</span>;
    return <span className="badge badge-pending"><MdAccessTime /> Pending</span>;
  };

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '100vh' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '3.5rem' }}>
        <div>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '0.5rem', color: 'var(--primary-purple)' }}>
            My Dashboard
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>
            Welcome back, <span style={{ fontWeight: '700', color: 'var(--text-dark)' }}>{user.name}</span>! Ready for your new family member?
          </p>
        </div>
        <div style={{ padding: '1rem 2rem', background: 'var(--light-purple)', borderRadius: '1.5rem', color: 'var(--primary-purple)', fontWeight: '700' }}>
          {applications.length} Applications Total
        </div>
      </header>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
           <div style={{ width: '40px', height: '40px', border: '4px solid var(--light-purple)', borderTopColor: 'var(--primary-purple)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        </div>
      ) : (
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--light-purple)', color: 'var(--primary-purple)' }}>
              <tr>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Pet Image</th>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Pet Name</th>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Date Applied</th>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Current Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.length > 0 ? (
                applications.map((app) => (
                  <tr key={app._id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background-color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <td style={{ padding: '1rem 2rem' }}>
                      <img 
                        src={app.pet?.imageUrl || `https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=60`} 
                        alt={app.pet?.name} 
                        style={{ width: '60px', height: '60px', borderRadius: '0.75rem', objectFit: 'cover' }}
                      />
                    </td>
                    <td style={{ padding: '1rem 2rem', fontWeight: '600' }}>{app.pet?.name || 'Unknown Pet'}</td>
                    <td style={{ padding: '1rem 2rem', color: 'var(--text-light)' }}>
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '1rem 2rem' }}>
                      {getStatusBadge(app.status)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-light)' }}>
                    <MdPets size={48} style={{ marginBottom: '1rem', opacity: 0.2, display: 'block', margin: '0 auto 1rem' }} />
                    <p>You haven't applied for any adoptions yet.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Dashboard;
