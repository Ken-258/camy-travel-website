import React from 'react';

// Importing your 8 logos
import partner1 from '../assets/partner-1.svg';
import partner2 from '../assets/partner-2.svg';
import partner3 from '../assets/partner-3.svg';
import partner4 from '../assets/partner-4.svg';
import partner5 from '../assets/partner-5.svg';
import partner6 from '../assets/partner-6.svg';
import partner7 from '../assets/partner-7.svg';
import partner8 from '../assets/partner-8.svg';
import partner9 from '../assets/partner-9.svg';
import partner10 from '../assets/partner-10.png';

// Standardized Plane Icon (18x18)
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function Partners() {
  // Array of your logos
  const partnerLogos = [partner1, partner2, partner3, partner4, partner5, partner6, partner7, partner8,partner9, partner10];

  // Duplicate the array to create the infinite scroll illusion seamlessly
  const infiniteLogos = [...partnerLogos, ...partnerLogos];

  return (
    <section className="py-5" style={{ backgroundColor: '#F4F9F8' }}>
      <div className="container py-4">
        <div className="row align-items-center">
          
          {/* Text Content Column */}
          <div className="col-lg-4 mb-4 mb-lg-0">
            {/* Uniformized Airplane Pill */}
            <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-4 bg-transparent">
              <PlaneIcon />
              <span className="small fw-medium">Parceiros</span>
            </div>
            
            {/* Uniformized Title */}
            <h2 className="display-5 fw-bold text-dark mb-4 mt-0">
              Nossos Parceiros
            </h2>
            
            {/* Uniformized Paragraph */}
            <p className="text-muted small mb-0 pe-lg-4">
              Trabalhamos em conjunto com as melhores companhias aéreas e fornecedores globais para garantir que a sua experiência de viagem seja segura, confortável e inesquecível do início ao fim.
            </p>
          </div>

          {/* Scrolling Logos Column */}
          <div className="col-lg-8 border-start border-secondary border-opacity-25 ps-lg-5 overflow-hidden">
            <div className="partner-carousel-container py-4 position-relative w-100">
              <div className="partner-track d-flex align-items-center">
                
                {infiniteLogos.map((logo, index) => (
                  <div key={index} className="partner-logo-wrapper px-4">
                    <img 
                      src={logo} 
                      alt={`Partner Logo ${index + 1}`} 
                      className="partner-img img-fluid" 
                    />
                  </div>
                ))}

              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        /* Fading gradient edges for the carousel */
        .partner-carousel-container {
          mask-image: linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%);
          -webkit-mask-image: linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 15%, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%);
        }

        /* Continuous scroll animation */
        .partner-track {
          width: calc(180px * 16); /* Approximated width of 16 logos */
          animation: scroll 35s linear infinite;
        }

        /* Pause animation when user hovers over it */
        .partner-track:hover {
          animation-play-state: paused;
        }

        .partner-logo-wrapper {
          min-width: 150px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        /* Styling the logos with a grayscale hover effect */
        .partner-img {
          max-width: 120px;
          max-height: 70px;
          object-fit: contain;
          filter: grayscale(100%) opacity(0.6);
          transition: all 0.3s ease;
        }

        .partner-img:hover {
          filter: grayscale(0%) opacity(1);
          transform: scale(1.05);
        }

        /* The scrolling keyframes */
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-150px * 8 - 2rem * 8)); } /* Scroll exactly half the track */
        }
      `}</style>
    </section>
  );
}