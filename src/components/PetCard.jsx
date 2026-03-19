import React from 'react';
import { Link } from 'react-router-dom';
import { MdOutlineInfo } from 'react-icons/md';

const PetCard = ({ pet }) => {
  return (
    <div className="card" style={{ 
      padding: '0', 
      overflow: 'hidden', 
      transition: 'transform 0.3s, box-shadow 0.3s',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }} onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(109, 40, 217, 0.2)';
    }} onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'var(--shadow)';
    }}>
      <div style={{ height: '220px', backgroundColor: '#f1f5f9', position: 'relative' }}>
        <img 
          src={pet.imageUrl || `https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400`} 
          alt={pet.name} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ 
          position: 'absolute', 
          top: '1rem', 
          right: '1rem', 
          backgroundColor: 'white', 
          padding: '0.25rem 0.75rem', 
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: '700',
          color: 'var(--primary-purple)',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          {pet.species}
        </div>
      </div>
      
      <div style={{ padding: '1.25rem', flexGrow: '1', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{pet.name}</h3>
          <span style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>{pet.age} years old</span>
        </div>
        
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '1.25rem', flexGrow: '1' }}>
          {pet.breed} • {pet.gender || 'Unknown'}
        </p>

        <Link 
          to={`/pets/${pet._id}`} 
          className="btn btn-primary" 
          style={{ width: '100%', justifyContent: 'center' }}
        >
          View Details <MdOutlineInfo />
        </Link>
      </div>
    </div>
  );
};

export default PetCard;
