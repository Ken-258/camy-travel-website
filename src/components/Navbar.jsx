import { useState, useEffect } from 'react';
import logo from '../assets/logo.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? 'scrolled py-2 shadow-sm bg-white' : 'navbar-dark bg-transparent py-3'}`} style={{ transition: 'all 0.3s ease-in-out' }}>
      <div className="container">
        <a className="navbar-brand" href="#">
          {/* Added responsive-logo class */}
          <img src={logo} alt="Camy Travel" className="responsive-logo" style={{ objectFit: 'contain' }} />
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className={`navbar-nav ${scrolled ? '' : 'border border-white border-opacity-50 rounded-pill'} px-4 py-2`}>
            <li className="nav-item mx-2"><a className={`nav-link custom-nav-link active ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} href="#">Home</a></li>
            <li className="nav-item mx-2"><a className={`nav-link custom-nav-link ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} href="#">Serviços</a></li>
            <li className="nav-item mx-2"><a className={`nav-link custom-nav-link ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} href="#">Sobre Nós</a></li>
            <li className="nav-item mx-2"><a className={`nav-link custom-nav-link ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} href="#">Consulte um Agente</a></li>
          </ul>
        </div>
        <div className="d-none d-lg-block">
          <button className="btn btn-start-now rounded-pill px-5 py-3 fw-bold shadow-sm">Start Now</button>
        </div>
      </div>

      <style>{`
        .custom-nav-link {
          transition: all 0.3s ease;
        }
        .custom-nav-link:hover {
          color: #00A88F !important;
          transform: translateY(-2px);
        }
        
        .btn-start-now {
          background-color: #00A88F;
          color: white;
          transition: all 0.3s ease;
        }
        .btn-start-now:hover {
          background-color: #004343; 
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15) !important;
        }

        /* Responsive Mobile Fixes */
        .responsive-logo {
          height: 100px;
        }
        @media (max-width: 768px) {
          .responsive-logo {
            height: 60px; /* Prevents navbar from being massive on phones */
          }
        }
      `}</style>
    </nav>
  );
}