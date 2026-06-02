import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const Compare = () => {
  const [motorcycles, setMotorcycles] = useState([]);
  const [selectedMotos, setSelectedMotos] = useState([null, null]);

  useEffect(() => {
    api.get('/motorcycles').then(res => setMotorcycles(res.data));
  }, []);

  const handleSelect = (index, id) => {
    const moto = motorcycles.find(m => m.id === parseInt(id));
    const newSelected = [...selectedMotos];
    newSelected[index] = moto || null;
    setSelectedMotos(newSelected);
  };

  const renderSpecs = (moto) => {
    if (!moto) return <div style={{ color: 'var(--text-secondary)', padding: '2rem', textAlign: 'center' }}>Motosiklet seçin</div>;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
        <img src={moto.image_url} alt={moto.model} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }} />
        <h3 style={{ textAlign: 'center', color: 'var(--accent-color)' }}>{moto.brand} {moto.model}</h3>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '0.75rem' }}>Yıl</th>
              <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{moto.year}</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '0.75rem' }}>Fiyat</th>
              <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{moto.price.toLocaleString('tr-TR')} ₺</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '0.75rem' }}>Motor Hacmi</th>
              <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{moto.cc} cc</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '0.75rem' }}>Beygir Gücü</th>
              <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{moto.hp} HP</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '0.75rem' }}>Yakıt Tüketimi</th>
              <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{moto.fuel_consumption} L</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
              <th style={{ padding: '0.75rem' }}>Ağırlık</th>
              <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{moto.weight} kg</td>
            </tr>
            <tr>
              <th style={{ padding: '0.75rem' }}>Maksimum Hız</th>
              <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{moto.top_speed} km/s</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="container animate-fade-in">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Motosiklet Karşılaştırma</h2>
      
      <div className="grid grid-cols-2">
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <select className="form-control" onChange={(e) => handleSelect(0, e.target.value)}>
            <option value="">1. Motosikleti Seçin</option>
            {motorcycles.map(m => <option key={m.id} value={m.id}>{m.brand} {m.model}</option>)}
          </select>
          {renderSpecs(selectedMotos[0])}
        </div>
        
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <select className="form-control" onChange={(e) => handleSelect(1, e.target.value)}>
            <option value="">2. Motosikleti Seçin</option>
            {motorcycles.map(m => <option key={m.id} value={m.id}>{m.brand} {m.model}</option>)}
          </select>
          {renderSpecs(selectedMotos[1])}
        </div>
      </div>
    </div>
  );
};

export default Compare;
