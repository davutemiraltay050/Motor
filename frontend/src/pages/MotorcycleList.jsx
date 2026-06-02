import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Search, Filter } from 'lucide-react';

const MotorcycleList = () => {
  const [motorcycles, setMotorcycles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    minCc: '',
    maxCc: '',
    minPrice: '',
    maxPrice: '',
    sortBy: '',
    sortOrder: ''
  });

  useEffect(() => {
    fetchMotorcycles();
  }, []);

  const fetchMotorcycles = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams(filters).toString();
      const response = await api.get(`/motorcycles?${query}`);
      setMotorcycles(response.data);
    } catch (error) {
      console.error('Error fetching motorcycles:', error);
    }
    setLoading(false);
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = (e) => {
    e.preventDefault();
    fetchMotorcycles();
  };

  return (
    <div className="container animate-fade-in">
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <Filter size={24} color="var(--accent-color)" /> Filtrele ve Ara
        </h2>
        <form onSubmit={applyFilters} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="grid grid-cols-3" style={{ alignItems: 'end' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Marka / Model Ara</label>
              <input type="text" name="search" className="form-control" placeholder="Yamaha, Honda..." value={filters.search} onChange={handleFilterChange} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Motor Hacmi (CC)</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="number" name="minCc" className="form-control" placeholder="Min" value={filters.minCc} onChange={handleFilterChange} />
                <input type="number" name="maxCc" className="form-control" placeholder="Max" value={filters.maxCc} onChange={handleFilterChange} />
              </div>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Fiyat (TL)</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="number" name="minPrice" className="form-control" placeholder="Min" value={filters.minPrice} onChange={handleFilterChange} />
                <input type="number" name="maxPrice" className="form-control" placeholder="Max" value={filters.maxPrice} onChange={handleFilterChange} />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="form-group" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <label style={{ marginBottom: 0, whiteSpace: 'nowrap' }}>Sırala:</label>
              <select className="form-control" style={{ width: '300px' }} onChange={(e) => {
                 const val = e.target.value;
                 if(!val) {
                   setFilters({...filters, sortBy: '', sortOrder: ''});
                 } else {
                   const [by, order] = val.split('_');
                   setFilters({...filters, sortBy: by, sortOrder: order});
                 }
              }}>
                <option value="">Varsayılan (En Son Eklenen)</option>
                <option value="price_ASC">Fiyata Göre Artan (Ucuzdan Pahalıya)</option>
                <option value="price_DESC">Fiyata Göre Azalan (Pahalıdan Ucuza)</option>
                <option value="cc_ASC">Motor Hacmine Göre Artan</option>
                <option value="cc_DESC">Motor Hacmine Göre Azalan</option>
                <option value="year_DESC">Modele Göre En Yeni</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary" style={{ height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', minWidth: '180px' }}>
              <Search size={18} /> Filtreleri Uygula
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>Yükleniyor...</div>
      ) : motorcycles.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>Sonuç bulunamadı.</div>
      ) : (
        <div className="grid grid-cols-3">
          {motorcycles.map(moto => (
            <div key={moto.id} className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <img src={moto.image_url} alt={`${moto.brand} ${moto.model}`} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3>{moto.brand} {moto.model}</h3>
                <div style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem', flex: 1 }}>
                  <p><strong>Yıl:</strong> {moto.year}</p>
                  <p><strong>Motor:</strong> {moto.cc} cc / {moto.hp} HP</p>
                  <p><strong>Fiyat:</strong> {moto.price.toLocaleString('tr-TR')} ₺</p>
                </div>
                <Link to={`/motorcycles/${moto.id}`} className="btn btn-primary" style={{ width: '100%' }}>Detayları Gör</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MotorcycleList;
