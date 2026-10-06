import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom'; // 1. Added useLocation here
import logo from '../assets/logo.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  
  // 2. This hook tracks the current URL path
  const location = useLocation(); 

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
    <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? 'scrolled shadow-sm bg-white rounded-pill mt-4 mx-auto floating-nav' : 'navbar-dark bg-transparent pt-4 pb-5'}`} style={{ transition: 'all 0.4s ease-in-out' }}>
      <div className="container">
        
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="Camy Travel" className={`responsive-logo ${scrolled ? 'scrolled-logo' : ''}`} style={{ objectFit: 'contain' }} />
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className={`navbar-nav ${scrolled ? '' : 'border border-white border-opacity-50 rounded-pill'} px-4 py-2`}>
            
            {/* 3. The 'active' class is now conditionally applied based on location.pathname */}
            <li className="nav-item mx-2">
              <Link className={`nav-link custom-nav-link ${location.pathname === '/' ? 'active' : ''} ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} to="/">Home</Link>
            </li>
            
            <li className="nav-item mx-2">
              <Link className={`nav-link custom-nav-link ${location.pathname === '/services' ? 'active' : ''} ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} to="/services">Serviços</Link>
            </li>
            
            <li className="nav-item mx-2">
              <Link className={`nav-link custom-nav-link ${location.pathname === '/sobre' ? 'active' : ''} ${scrolled ? 'text-dark fw-medium' : 'text-white'}`} to="/sobre">Sobre Nós</Link>
            </li>
            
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
            height: 60px;
          }
        }
        
        /* Floating Nav Scrolled State fixes */
        .floating-nav {
          width: 85% !important;
          max-width: 1200px;
          padding-top: 12px !important;
          padding-bottom: 12px !important;
          padding-left: 30px !important;
          padding-right: 30px !important;
        }

        /* Logo smooth shrink on scroll */
        .responsive-logo {
          height: 100px;
          transition: height 0.4s ease;
        }
        .scrolled-logo {
          height: 55px !important;
        }

        @media (max-width: 991px) {
          .floating-nav {
            width: 95% !important;
            border-radius: 25px !important;
            padding-left: 15px !important;
            padding-right: 15px !important;
          }
        }

        @media (max-width: 768px) {
          .responsive-logo {
            height: 60px;
          }
          .scrolled-logo {
            height: 45px !important;
          }
<<<<<<< Updated upstream
=======

          /* 1. SCROLLED STATE (White Bar) - Morph pill into rounded rectangle when open */
          nav.scrolled:has(.navbar-collapse.show),
          nav.scrolled:has(.navbar-collapse.collapsing) {
            border-radius: 1.5rem !important;
          }

          /* 2. UNSCROLLED STATE (Transparent) - Make entire Navbar Glassy when open */
          nav:not(.scrolled):has(.navbar-collapse.show),
          nav:not(.scrolled):has(.navbar-collapse.collapsing) {
            background-color: rgba(20, 45, 45, 0.85) !important;
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            border-bottom-left-radius: 1.5rem !important;
            border-bottom-right-radius: 1.5rem !important;
            padding-top: 1.5rem !important;
            padding-bottom: 1.5rem !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          }

          /* 3. FLATTEN THE INNER CONTAINER - This ensures we only see ONE rectangle */
          .navbar-collapse {
            background: transparent !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 0 1rem 0 !important;
            margin-top: 1rem;
          }
          
          /* 4. MOBILE LINK SPACING & TEXT ALIGNMENT */
          .navbar-collapse .nav-link {
            padding: 12px 16px !important;
            margin: 4px 16px;
            border-radius: 0.5rem;
            transition: all 0.3s ease;
            font-weight: 600 !important;
            border: none !important;
            text-decoration: none !important;
            text-align: center !important; 
          }

          /* Scrolled Link Colors */
          nav.scrolled .navbar-collapse .nav-link {
            color: #004343 !important;
          }
          nav.scrolled .navbar-collapse .nav-link:hover:not(.active) {
            background-color: rgba(0, 168, 143, 0.1);
            color: #00A88F !important;
          }

          /* Unscrolled Link Colors */
          nav:not(.scrolled) .navbar-collapse .nav-link {
            color: #ffffff !important;
          }
          nav:not(.scrolled) .navbar-collapse .nav-link:hover:not(.active) {
            background-color: rgba(255, 255, 255, 0.1);
          }
          
          /* 5. PERFECT ACTIVE BUTTON (White text, green background, NO borders) */
          .navbar-collapse .nav-link.active {
            background-color: #00A88F !important; 
            color: #ffffff !important; 
            border: none !important;
            outline: none !important;
            box-shadow: none !important;
          }
>>>>>>> Stashed changes
        }
      `}</style>
    </nav>
  );
}