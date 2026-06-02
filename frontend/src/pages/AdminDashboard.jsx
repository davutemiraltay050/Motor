import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import api from '../utils/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    brand: '', model: '', year: '', cc: '', hp: '', fuel_consumption: '', weight: '', top_speed: '', price: '', image_url: ''
  });
  const [message, setMessage] = useState('');

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/motorcycles', formData);
      setMessage('Motosiklet başarıyla eklendi!');
      setFormData({ brand: '', model: '', year: '', cc: '', hp: '', fuel_consumption: '', weight: '', top_speed: '', price: '', image_url: '' });
    } catch (error) {
      setMessage('Hata: ' + (error.response?.data?.error || 'Bilinmeyen hata'));
    }
  };

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '800px' }}>
      <div className="glass-panel" style={{ padding: '3rem' }}>
        <h2 style={{ marginBottom: '2rem' }}>Admin Paneli - Yeni Motosiklet Ekle</h2>
        {message && <div style={{ padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', background: message.includes('Hata') ? 'rgba(239, 68, 68, 0.2)' : 'rgba(34, 197, 94, 0.2)', border: `1px solid ${message.includes('Hata') ? '#ef4444' : '#22c55e'}` }}>{message}</div>}
        
        <form onSubmit={handleSubmit} className="grid grid-cols-2">
          <div className="form-group"><label>Marka</label><input type="text" name="brand" className="form-control" value={formData.brand} onChange={handleChange} required /></div>
          <div className="form-group"><label>Model</label><input type="text" name="model" className="form-control" value={formData.model} onChange={handleChange} required /></div>
          <div className="form-group"><label>Yıl</label><input type="number" name="year" className="form-control" value={formData.year} onChange={handleChange} required /></div>
          <div className="form-group"><label>Motor Hacmi (CC)</label><input type="number" name="cc" className="form-control" value={formData.cc} onChange={handleChange} required /></div>
          <div className="form-group"><label>Beygir Gücü (HP)</label><input type="number" name="hp" className="form-control" value={formData.hp} onChange={handleChange} required /></div>
          <div className="form-group"><label>Yakıt Tüketimi (L/100km)</label><input type="number" step="0.1" name="fuel_consumption" className="form-control" value={formData.fuel_consumption} onChange={handleChange} required /></div>
          <div className="form-group"><label>Ağırlık (kg)</label><input type="number" name="weight" className="form-control" value={formData.weight} onChange={handleChange} required /></div>
          <div className="form-group"><label>Maksimum Hız (km/s)</label><input type="number" name="top_speed" className="form-control" value={formData.top_speed} onChange={handleChange} required /></div>
          <div className="form-group"><label>Fiyat (TL)</label><input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange} required /></div>
          <div className="form-group"><label>Görsel URL</label><input type="url" name="image_url" className="form-control" value={formData.image_url} onChange={handleChange} required /></div>
          
          <div style={{ gridColumn: 'span 2' }}>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Motosiklet Ekle</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
