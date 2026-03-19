import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../api/axiosInstance';
import { MdCheckCircle, MdNavigateBefore, MdSend } from 'react-icons/md';

const PetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [applied, setApplied] = useState(false);
  
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const { data } = await API.get(`/pets/${id}`);
        setPet(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Pet not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchPet();
  }, [id]);

  const handleApply = async () => {
    if (!token) return navigate('/login');
    setSubmitting(true);
    try {
      await API.post('/adoptions', { pet: id });
      setApplied(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Adoption application failed.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div style={{ padding: '5rem', textAlign: 'center' }}>
      <div style={{ width: '40px', height: '40px', border: '4px solid var(--light-purple)', borderTopColor: 'var(--primary-purple)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }} />
    </div>
  );

  if (error) return (
    <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
      <h2 style={{ color: 'var(--error)', marginBottom: '1.5rem' }}>{error}</h2>
      <Link to="/" className="btn btn-outline"><MdNavigateBefore /> Back to Pets</Link>
    </div>
  );

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light)', marginBottom: '2rem', fontWeight: '500' }} className="nav-link">
        <MdNavigateBefore /> Back to Listing
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'start' }}>
        <div style={{ flex: '1' }}>
          <img 
            src={pet.imageUrl || `https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800`} 
            alt={pet.name} 
            style={{ width: '100%', borderRadius: '2rem', boxShadow: 'var(--shadow)', maxHeight: '550px', objectFit: 'cover' }}
          />
        </div>

        <div style={{ flex: '1', padding: '1rem 0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ 
              padding: '0.5rem 1rem', 
              backgroundColor: 'var(--light-purple)', 
              color: 'var(--primary-purple)', 
              borderRadius: '9999px',
              fontWeight: '700',
              fontSize: '0.875rem'
            }}>
              {pet.species}
            </span>
            <span style={{ 
              padding: '0.5rem 1rem', 
              backgroundColor: pet.status === 'adopted' ? 'var(--badge-rejected)' : 'var(--badge-approved)', 
              color: pet.status === 'adopted' ? '#991b1b' : '#065f46', 
              borderRadius: '9999px',
              fontWeight: '700',
              fontSize: '0.875rem'
            }}>
              {pet.status === 'adopted' ? 'Adopted' : 'Available'}
            </span>
          </div>

          <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-dark)', marginBottom: '0.5rem', lineHeight: '1.2' }}>
            {pet.name}
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-light)', marginBottom: '2rem', fontWeight: '500' }}>
            {pet.breed} • {pet.age} Years Old • {pet.gender || 'Unknown'}
          </p>

          <div className="card" style={{ marginBottom: '2.5rem', lineHeight: '1.8', color: 'var(--text-light)', backgroundColor: 'rgba(255,255,255,0.5)' }}>
            <h3 style={{ color: 'var(--text-dark)', marginBottom: '1rem', fontSize: '1.25rem' }}>All About {pet.name}</h3>
            {pet.description || 'No description provided.'}
          </div>

          {applied ? (
            <div style={{ 
              padding: '2rem', 
              backgroundColor: '#d1fae5', 
              color: '#065f46', 
              borderRadius: '1.5rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '1rem',
              fontWeight: '600',
              fontSize: '1.1rem'
            }}>
              <MdCheckCircle size={32} />
              Application Sent Successfully! Our team will contact you soon.
            </div>
          ) : (
            pet.status !== 'adopted' && (
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                {role === 'admin' ? (
                  <Link to="/admin" className="btn btn-outline" style={{ padding: '1rem 2rem' }}>Manage in Admin Panel</Link>
                ) : (
                  <button 
                    onClick={handleApply} 
                    disabled={submitting}
                    className="btn btn-primary" 
                    style={{ padding: '1.25rem 3rem', fontSize: '1.25rem', flexGrow: '1' }}
                  >
                    {token ? (submitting ? 'Applying...' : 'Apply for Adoption') : 'Sign In to Apply'} <MdSend size={24} />
                  </button>
                )}
              </div>
            )
          )}
        </div>
      </div>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default PetDetails;
