import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import { Star } from 'lucide-react';

const MotorcycleDetail = () => {
  const { id } = useParams();
  const [moto, setMoto] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [motoRes, reviewsRes] = await Promise.all([
        api.get(`/motorcycles/${id}`),
        api.get(`/reviews/${id}`)
      ]);
      setMoto(motoRes.data);
      setReviews(reviewsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    try {
      await api.post('/reviews', { motorcycle_id: id, rating, comment });
      setComment('');
      setRating(5);
      fetchData(); // Refresh reviews
    } catch (error) {
      setReviewError(error.response?.data?.error || 'Yorum eklenirken hata oluştu.');
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', padding: '3rem' }}>Yükleniyor...</div>;
  if (!moto) return <div className="container">Motosiklet bulunamadı.</div>;

  return (
    <div className="container animate-fade-in">
      <div className="glass-panel" style={{ overflow: 'hidden', marginBottom: '2rem' }}>
        <img src={moto.image_url} alt={`${moto.brand} ${moto.model}`} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
        <div style={{ padding: '2rem' }}>
          <h1 style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {moto.brand} {moto.model}
            <span style={{ color: 'var(--accent-color)', fontSize: '1.8rem' }}>{moto.price.toLocaleString('tr-TR')} ₺</span>
          </h1>
          
          <div className="grid grid-cols-4" style={{ marginTop: '2rem', gap: '1rem' }}>
            <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Yıl</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{moto.year}</div>
            </div>
            <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Motor Hacmi</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{moto.cc} cc</div>
            </div>
            <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Beygir Gücü</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{moto.hp} HP</div>
            </div>
            <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Yakıt Tüketimi</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{moto.fuel_consumption} L/100km</div>
            </div>
            <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Ağırlık</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{moto.weight} kg</div>
            </div>
            <div className="glass-panel" style={{ padding: '1rem', textAlign: 'center' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Maksimum Hız</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{moto.top_speed} km/s</div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
        <h2>Kullanıcı Yorumları</h2>
        
        {user ? (
          <form onSubmit={handleReviewSubmit} style={{ marginBottom: '2rem', paddingBottom: '2rem', borderBottom: '1px solid var(--glass-border)' }}>
            <h4 style={{ marginBottom: '1rem' }}>Deneyiminizi Paylaşın</h4>
            {reviewError && <div style={{ color: '#fca5a5', marginBottom: '1rem' }}>{reviewError}</div>}
            <div className="form-group">
              <label>Puanınız</label>
              <select className="form-control" value={rating} onChange={(e) => setRating(Number(e.target.value))} style={{ width: '100px' }}>
                <option value="5">5 Yıldız</option>
                <option value="4">4 Yıldız</option>
                <option value="3">3 Yıldız</option>
                <option value="2">2 Yıldız</option>
                <option value="1">1 Yıldız</option>
              </select>
            </div>
            <div className="form-group">
              <label>Yorumunuz</label>
              <textarea className="form-control" rows="3" value={comment} onChange={(e) => setComment(e.target.value)} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Yorum Gönder</button>
          </form>
        ) : (
          <div style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', marginBottom: '2rem' }}>
            Yorum yapmak için lütfen <a href="/login">giriş yapın</a>.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {reviews.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>Henüz yorum yapılmamış. İlk yorumu siz yapın!</p>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <strong>{review.user_name}</strong>
                  <div style={{ display: 'flex', gap: '2px', color: '#fbbf24' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{review.comment}</p>
                <small style={{ color: 'var(--text-secondary)', opacity: 0.7 }}>
                  {new Date(review.created_at).toLocaleDateString('tr-TR')}
                </small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MotorcycleDetail;
