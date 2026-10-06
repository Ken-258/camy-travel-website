import React from 'react';
import { Link } from 'react-router-dom';
import maputoBg from '../assets/maputo-bg.jpg';

export default function ServiceHero() {
  return (
    <section 
      className="position-relative" 
      style={{ 
        backgroundImage: `url(${maputoBg})`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '60vh', 
        display: 'flex', 
        alignItems: 'center' 
      }}
    >
      {/* Dark overlay for text readability */}
      <div 
        className="hero-overlay" 
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1
        }}
      ></div>

      <div className="container position-relative text-center text-white w-100" style={{ paddingTop: '150px', paddingBottom: '40px', zIndex: 2 }}>
        
        <h1 className="display-4 fw-bold mb-3">Nossos Contactos</h1>
        
        <p className="lead mb-4 fs-5 mx-auto" style={{ maxWidth: '600px' }}>
          Explore as nossas soluções personalizadas de viagens, planeadas ao detalhe para garantir o seu conforto e tranquilidade.
        </p>
        
        {/* Breadcrumb matching landing page styling */}
        <div 
          className="d-inline-flex align-items-center border border-white rounded-pill px-3 py-1 mb-3"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(5px)' }}
        >
          <Link to="/" className="text-white text-decoration-none small fw-medium transition-link d-flex align-items-center">
            Home
          </Link>
          <span className="mx-2 text-white-50 small">/</span>
          <span className="text-white small fw-bold">Contacte Nos</span>
        </div>
      </div>

      <style>{`
        .transition-link {
          transition: color 0.3s ease;
        }
        .transition-link:hover {
          color: #00A88F !important;
        }
      `}</style>
    </section>
  );
}