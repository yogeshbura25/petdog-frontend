import React, { useState, useEffect } from 'react';
import API from '../api/axiosInstance';
import PetCard from '../components/PetCard';
import { MdSearch, MdFilterAlt, MdNavigateBefore, MdNavigateNext } from 'react-icons/md';

const Pets = () => {
  const [pets, setPets] = useState([]);
  const [search, setSearch] = useState('');
  const [species, setSpecies] = useState('');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState({ min: '', max: '' });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPets = async () => {
      setLoading(true);
      try {
        const { data } = await API.get('/pets', {
          params: { search, species, breed, minAge: age.min, maxAge: age.max, page }
        });
        setPets(data.pets);
        setTotalPages(data.totalPages);
      } catch (err) {
        console.error('Error fetching pets:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPets();
  }, [search, species, breed, age, page]);

  const handleSearch = (e) => setSearch(e.target.value);
  const handleSpeciesChange = (e) => { setSpecies(e.target.value); setPage(1); };
  const handleBreedChange = (e) => { setBreed(e.target.value); setPage(1); };
  const handleAgeChange = (e) => { setAge({ ...age, [e.target.name]: e.target.value }); setPage(1); };

  return (
    <div className="container" style={{ padding: '2rem 1.5rem', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', color: 'var(--primary-purple)' }}>
          Find Your Perfect Companion
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto' }}>
          Browse through hundreds of pets waiting for their forever homes. 
          Use filters to find the right match for you.
        </p>
      </header>

      {/* Filter Bar */}
      <div className="card" style={{ 
        display: 'flex', 
        gap: '1rem', 
        flexWrap: 'wrap', 
        alignItems: 'center', 
        justifyContent: 'center',
        marginBottom: '3rem',
        padding: '1.5rem',
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        border: '1px solid rgba(109, 40, 217, 0.1)'
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 250px' }}>
          <MdSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-purple)', fontSize: '1.25rem' }} />
          <input 
            type="text" 
            placeholder="Search name..." 
            value={search}
            onChange={handleSearch}
            className="filter-input"
            style={{ paddingLeft: '3rem' }}
          />
        </div>

        {/* Species */}
        <div style={{ position: 'relative', flex: '1 1 150px' }}>
          <MdFilterAlt style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-purple)' }} />
          <select 
            value={species} 
            onChange={handleSpeciesChange}
            className="filter-input"
            style={{ paddingLeft: '2.5rem', appearance: 'none' }}
          >
            <option value="">All Species</option>
            <option value="Dog">Dogs</option>
            <option value="Cat">Cats</option>
            <option value="Bird">Birds</option>
            <option value="Rabbit">Rabbits</option>
          </select>
        </div>

        {/* Breed */}
        <div style={{ position: 'relative', flex: '1 1 150px' }}>
          <input 
            type="text" 
            placeholder="Breed..." 
            value={breed}
            onChange={handleBreedChange}
            className="filter-input"
          />
        </div>

        {/* Age Range */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '0 1 auto', backgroundColor: '#f1f5f9', padding: '0.25rem 0.75rem', borderRadius: '0.75rem' }}>
          <span style={{ fontWeight: '600', fontSize: '0.85rem', color: 'var(--text-light)', whiteSpace: 'nowrap' }}>Age:</span>
          <input 
            type="number" 
            name="min" 
            placeholder="Min" 
            value={age.min}
            onChange={handleAgeChange}
            style={{ width: '55px', padding: '0.5rem', borderRadius: '0.5rem', border: 'none', backgroundColor: 'white', textAlign: 'center', outline: 'none', fontSize: '0.9rem' }} 
          />
          <span style={{ color: '#94a3b8' }}>-</span>
          <input 
            type="number" 
            name="max" 
            placeholder="Max" 
            value={age.max}
            onChange={handleAgeChange}
            style={{ width: '55px', padding: '0.5rem', borderRadius: '0.5rem', border: 'none', backgroundColor: 'white', textAlign: 'center', outline: 'none', fontSize: '0.9rem' }} 
          />
        </div>

        {/* Clear Button */}
        {(search || species || breed || age.min || age.max) && (
          <button 
            onClick={() => {
              setSearch('');
              setSpecies('');
              setBreed('');
              setAge({ min: '', max: '' });
              setPage(1);
            }}
            style={{ 
              backgroundColor: 'transparent', 
              color: 'var(--error)', 
              fontWeight: '600', 
              fontSize: '0.9rem',
              padding: '0.5rem 1rem',
              borderRadius: '0.75rem'
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
           <div style={{ 
             width: '40px', 
             height: '40px', 
             border: '4px solid var(--light-purple)', 
             borderTopColor: 'var(--primary-purple)', 
             borderRadius: '50%', 
             animation: 'spin 1s linear infinite' 
           }} />
        </div>
      ) : (
        <>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
            gap: '2rem' 
          }}>
            {pets.length > 0 ? (
              pets.map(pet => <PetCard key={pet._id} pet={pet} />)
            ) : (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: 'var(--text-light)' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No pets found matching your criteria.</h3>
                <p>Try clearing some filters or searching for something else.</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem', marginTop: '4rem' }}>
              <button 
                disabled={page === 1} 
                onClick={() => setPage(page - 1)} 
                className="btn btn-outline"
                style={{ opacity: page === 1 ? 0.5 : 1 }}
              >
                <MdNavigateBefore size={24} /> Previous
              </button>
              <span style={{ fontWeight: '600', color: 'var(--primary-purple)' }}>
                Page {page} of {totalPages}
              </span>
              <button 
                disabled={page === totalPages} 
                onClick={() => setPage(page + 1)} 
                className="btn btn-outline"
                style={{ opacity: page === totalPages ? 0.5 : 1 }}
              >
                 Next <MdNavigateNext size={24} />
              </button>
            </div>
          )}
        </>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .filter-input {
          width: 100%;
          padding: 0.85rem 1rem;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          outline: none;
          font-size: 1rem;
          transition: all 0.3s;
          background-color: #f8fafc;
          font-family: inherit;
        }

        .filter-input:focus {
          border-color: var(--primary-purple);
          background-color: white;
          box-shadow: 0 0 0 4px rgba(109, 40, 217, 0.1);
        }
      `}</style>
    </div>
  );
};

export default Pets;
