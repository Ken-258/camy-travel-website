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
    <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? 'scrolled py-2' : 'navbar-dark bg-transparent py-3'}`}>
      <div className="container">
        <a className="navbar-brand" href="#">
          <img src={logo} alt="Camy Travel" height="70" />
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          {/* Notice the border and border-white classes here instead of bg-dark */}
          <ul className={`navbar-nav ${scrolled ? '' : 'border border-white border-opacity-50 rounded-pill'} px-4 py-2`}>
            {/* The Home link now has the 'active' class */}
            <li className="nav-item mx-2"><a className={`nav-link active ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} href="#">Home</a></li>
            <li className="nav-item mx-2"><a className={`nav-link ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} href="#">Serviços</a></li>
            <li className="nav-item mx-2"><a className={`nav-link ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} href="#">Sobre Nós</a></li>
            <li className="nav-item mx-2"><a className={`nav-link ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} href="#">Consulte um Agente</a></li>
          </ul>
        </div>
        <div className="d-none d-lg-block">
          {/* Button padding increased to px-5 py-3 for a larger footprint */}
          <button className="btn text-white rounded-pill px-5 py-3 fw-bold shadow-sm" style={{ backgroundColor: '#00A88F' }}>Start Now</button>
        </div>
      </div>
    </nav>
  );
}