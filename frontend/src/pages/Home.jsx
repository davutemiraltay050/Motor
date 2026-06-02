import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem', marginTop: '-2rem' }}>
      {/* Full width hero with parallax-like background */}
      <div style={{ 
        position: 'relative',
        padding: '12rem 2rem', 
        textAlign: 'center', 
        marginBottom: '4rem',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("/bajaj-pulsar.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          filter: 'brightness(0.35) contrast(1.1)',
          zIndex: 0
        }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '150px', background: 'linear-gradient(to bottom, transparent, var(--bg-color))', zIndex: 1 }} />
        
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', color: '#ffffff', textShadow: '0 4px 15px rgba(0,0,0,0.9)', fontWeight: 800 }}>
            Motoweb'e Hoş Geldiniz
          </h1>
          <p style={{ fontSize: '1.5rem', color: '#f8fafc', maxWidth: '800px', margin: '0 auto 2.5rem', textShadow: '0 2px 10px rgba(0,0,0,0.9)' }}>
            Motosiklet dünyasını keşfedin, modelleri karşılaştırın ve bilinçli kararlar verin. 
            Hayalinizdeki motosikleti bulmak için doğru yerdesiniz.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
            <Link to="/motorcycles" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1.2rem 2.5rem', boxShadow: '0 4px 20px rgba(59, 130, 246, 0.6)' }}>
              Motosikletleri Keşfet
            </Link>
            <Link to="/compare" className="btn btn-secondary" style={{ fontSize: '1.2rem', padding: '1.2rem 2.5rem', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.4)' }}>
              Karşılaştırma Yap
            </Link>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="grid grid-cols-3" style={{ position: 'relative', zIndex: 3 }}>
          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <h3 style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>Geniş Veritabanı</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Farklı marka ve modellerin detaylı teknik özelliklerine tek bir yerden ulaşın.</p>
          </div>
          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <h3 style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>Kolay Karşılaştırma</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>İlgilendiğiniz modelleri yan yana koyarak avantajlarını ve dezavantajlarını görün.</p>
          </div>
          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <h3 style={{ color: 'var(--accent-color)', fontSize: '1.5rem' }}>Kullanıcı Yorumları</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Gerçek kullanıcı deneyimlerini okuyun, kendi deneyimlerinizi paylaşın.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
