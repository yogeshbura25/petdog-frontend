import React, { useState, useEffect } from 'react';
import API from '../api/axiosInstance';
import { MdCheckCircle, MdCancel, MdPerson, MdPets, MdAdd, MdDelete, MdEdit } from 'react-icons/md';

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('applications');

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingPetId, setEditingPetId] = useState(null);
  const [petForm, setPetForm] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    gender: 'Male',
    description: '',
    imageUrl: '',
    status: 'available'
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'applications') {
        const { data } = await API.get('/adoptions');
        setApplications(data);
      } else {
        const { data } = await API.get('/pets');
        setPets(data.pets);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await API.put(`/adoptions/${id}`, { status });
      fetchData(); // Refresh list to show automatic status updates (Backend logic)
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating status');
    }
  };

  const handleDeletePet = async (id) => {
    if (!window.confirm('Are you sure you want to delete this pet?')) return;
    try {
      await API.delete(`/pets/${id}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting pet');
    }
  };

  const handleOpenModal = (pet = null) => {
    if (pet) {
      setIsEditing(true);
      setEditingPetId(pet._id);
      setPetForm({
        name: pet.name,
        species: pet.species,
        breed: pet.breed,
        age: pet.age,
        gender: pet.gender || 'Male',
        description: pet.description || '',
        imageUrl: pet.imageUrl || '',
        status: pet.status || 'available'
      });
    } else {
      setIsEditing(false);
      setEditingPetId(null);
      setPetForm({
        name: '',
        species: '',
        breed: '',
        age: '',
        gender: 'Male',
        description: '',
        imageUrl: '',
        status: 'available'
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setEditingPetId(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPetForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitPet = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await API.put(`/pets/${editingPetId}`, petForm);
      } else {
        await API.post('/pets', petForm);
      }
      handleCloseModal();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving pet');
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'approved') return <span className="badge badge-approved">Approved</span>;
    if (status === 'rejected') return <span className="badge badge-rejected">Rejected</span>;
    return <span className="badge badge-pending">Pending</span>;
  };

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '100vh' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--primary-purple)' }}>
          Admin Panel
        </h1>
        <div style={{ display: 'flex', gap: '2rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '0.5rem' }}>
          <button 
            style={{ 
              fontWeight: activeTab === 'applications' ? '700' : '500', 
              color: activeTab === 'applications' ? 'var(--primary-purple)' : 'var(--text-light)', 
              fontSize: '1.2rem',
              position: 'relative',
              backgroundColor: 'transparent'
            }}
            onClick={() => setActiveTab('applications')}
          >
            Review Applications
            {activeTab === 'applications' && <div style={{ position: 'absolute', bottom: '-7px', left: 0, width: '100%', height: '3px', borderRadius: '3px', backgroundColor: 'var(--primary-purple)' }} />}
          </button>
          <button 
            style={{ 
              fontWeight: activeTab === 'pets' ? '700' : '500', 
              color: activeTab === 'pets' ? 'var(--primary-purple)' : 'var(--text-light)', 
              fontSize: '1.2rem',
              position: 'relative',
              backgroundColor: 'transparent'
            }}
            onClick={() => setActiveTab('pets')}
          >
            Manage Pets
            {activeTab === 'pets' && <div style={{ position: 'absolute', bottom: '-7px', left: 0, width: '100%', height: '3px', borderRadius: '3px', backgroundColor: 'var(--primary-purple)' }} />}
          </button>
        </div>
      </header>

      {loading ? (
        <div style={{ padding: '5rem', textAlign: 'center' }}>
          <div style={{ width: '40px', height: '40px', border: '4px solid var(--light-purple)', borderTopColor: 'var(--primary-purple)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto' }} />
        </div>
      ) : activeTab === 'applications' ? (
        /* Applications Table */
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--light-purple)', color: 'var(--primary-purple)' }}>
              <tr>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Adopter</th>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Pet Name</th>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Date</th>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Status</th>
                <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length > 0 ? (
                applications.map((app) => (
                  <tr key={app._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem 2rem' }}>
                      <div style={{ fontWeight: '600' }}>{app.user?.name}</div>
                      <div style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{app.user?.email}</div>
                    </td>
                    <td style={{ padding: '1rem 2rem', fontWeight: '500' }}>{app.pet?.name || 'Deleted Pet'}</td>
                    <td style={{ padding: '1rem 2rem', color: 'var(--text-light)' }}>{new Date(app.createdAt).toLocaleDateString()}</td>
                    <td style={{ padding: '1rem 2rem' }}>{getStatusBadge(app.status)}</td>
                    <td style={{ padding: '1rem 2rem' }}>
                      {app.status === 'pending' && (
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                          <button onClick={() => handleUpdateStatus(app._id, 'approved')} className="btn btn-primary" style={{ backgroundColor: '#10b981', padding: '0.5rem 1rem' }}>Approve</button>
                          <button onClick={() => handleUpdateStatus(app._id, 'rejected')} className="btn btn-outline" style={{ border: '2px solid #ef4444', color: '#ef4444', padding: '0.5rem 1rem' }}>Reject</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-light)' }}>No applications to review.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      ) : (
        /* Pets Table */
        <>
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={() => handleOpenModal()} className="btn btn-primary"><MdAdd /> Add New Pet</button>
          </div>
          <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ backgroundColor: 'var(--light-purple)', color: 'var(--primary-purple)' }}>
                <tr>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Pet</th>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Species</th>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Breed</th>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Status</th>
                  <th style={{ padding: '1.25rem 2rem', fontWeight: '700' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pets.length > 0 ? (
                  pets.map((pet) => (
                    <tr key={pet._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img 
                          src={pet.imageUrl || `https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=40`} 
                          alt={pet.name} 
                          style={{ width: '40px', height: '40px', borderRadius: '0.5rem', objectFit: 'cover' }}
                        />
                        <span style={{ fontWeight: '600' }}>{pet.name}</span>
                      </td>
                      <td style={{ padding: '1rem 2rem' }}>{pet.species}</td>
                      <td style={{ padding: '1rem 2rem' }}>{pet.breed}</td>
                      <td style={{ padding: '1rem 2rem' }}>
                        <span style={{ 
                          padding: '0.25rem 0.75rem', 
                          borderRadius: '9999px', 
                          backgroundColor: pet.status === 'adopted' ? '#fef3c7' : '#d1fae5',
                          color: pet.status === 'adopted' ? '#92400e' : '#065f46',
                          fontSize: '0.85rem',
                          fontWeight: '600'
                        }}>{pet.status}</span>
                      </td>
                      <td style={{ padding: '1rem 2rem' }}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                           <button onClick={() => handleOpenModal(pet)} style={{ color: 'var(--primary-purple)', backgroundColor: 'transparent' }}><MdEdit size={20} /></button>
                           <button onClick={() => handleDeletePet(pet._id)} style={{ color: 'var(--error)', backgroundColor: 'transparent' }}><MdDelete size={20} /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-light)' }}>No pets found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
      {/* Pet Management Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content card" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px', width: '90%', padding: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '2rem', color: 'var(--primary-purple)', fontWeight: '800' }}>
                {isEditing ? 'Edit Pet' : 'Add New Pet'}
              </h2>
              <button onClick={handleCloseModal} style={{ backgroundColor: 'transparent', color: 'var(--text-light)' }}><MdCancel size={32} /></button>
            </div>
            <form onSubmit={handleSubmitPet} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ gridColumn: 'span 2' }}>
                <label className="label">Pet Name</label>
                <input className="input" name="name" value={petForm.name} onChange={handleInputChange} required placeholder="e.g. Buddy" />
              </div>
              <div>
                <label className="label">Species</label>
                <input className="input" name="species" value={petForm.species} onChange={handleInputChange} required placeholder="e.g. Dog" />
              </div>
              <div>
                <label className="label">Breed</label>
                <input className="input" name="breed" value={petForm.breed} onChange={handleInputChange} required placeholder="e.g. Golden Retriever" />
              </div>
              <div>
                <label className="label">Age (Years)</label>
                <input className="input" type="number" name="age" value={petForm.age} onChange={handleInputChange} required placeholder="e.g. 2" />
              </div>
              <div>
                <label className="label">Gender</label>
                <select className="input" name="gender" value={petForm.gender} onChange={handleInputChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label className="label">Image URL</label>
                <input className="input" name="imageUrl" value={petForm.imageUrl} onChange={handleInputChange} placeholder="Unsplash URL or image link" />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label className="label">Description</label>
                <textarea className="input" name="description" value={petForm.description} onChange={handleInputChange} rows="4" placeholder="Tell us about this pet..." style={{ resize: 'none' }}></textarea>
              </div>
              <div style={{ gridColumn: 'span 2', marginTop: '1rem' }}>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1.25rem' }}>
                  {isEditing ? 'Update Pet' : 'Add Pet to Listing'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.3s ease;
        }

        .modal-content {
          animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--text-dark);
          font-size: 0.9rem;
        }

        .input {
          width: 100%;
          padding: 0.85rem 1rem;
          border-radius: 0.75rem;
          border: 2px solid #e2e8f0;
          font-family: inherit;
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }

        .input:focus {
          border-color: var(--primary-purple);
          outline: none;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
