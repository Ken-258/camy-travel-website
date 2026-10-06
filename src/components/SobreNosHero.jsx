import { Link } from 'react-router-dom';
import maputoBg from '../assets/maputo-bg.jpg';

const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function SobreNosHero() {
  return (
    <section 
      className="position-relative hero-section" 
      style={{ 
        backgroundImage: `url(${maputoBg})`, 
        minHeight: '60vh', 
        display: 'flex', 
        alignItems: 'center' 
      }}
    >
      <div className="hero-overlay"></div>
      
      <div className="container position-relative text-center text-white w-100" style={{ paddingTop: '150px', paddingBottom: '40px', zIndex: 2 }}>
        
        <div className="d-inline-flex align-items-center border border-white rounded-pill px-3 py-1 mb-3 bg-transparent">
          <PlaneIcon />
          <span className="small fw-medium">Sobre Nós</span>
        </div>

        <h1 className="display-4 fw-bold mb-3">Sobre a Camy Travel</h1>
        
        <p className="lead mb-4 fs-5 mx-auto opacity-75" style={{ maxWidth: '650px' }}>
          Conheça a nossa história, os nossos valores e os profissionais dedicados a tornar a sua viagem inesquecível.
        </p>
        
        <div 
          className="d-inline-flex align-items-center border border-white rounded-pill px-3 py-1 mb-3"
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(5px)' }}
        >
          <Link to="/" className="text-white text-decoration-none small fw-medium transition-link d-flex align-items-center">
            Home
          </Link>
          <span className="mx-2 text-white-50 small">/</span>
          <span className="text-white small fw-bold">Sobre Nós</span>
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