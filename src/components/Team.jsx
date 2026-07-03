import { useRef } from 'react';
import bgImage from '../assets/maputo-bg.jpg';

// Note: Adjust the filenames if they differ in your assets folder
import team1 from '../assets/team1.jpg';
import team2 from '../assets/team2.jpg';
import team3 from '../assets/team3.jpg';
import team4 from '../assets/team4.jpg';
import team5 from '../assets/team5.jpg';
import team6 from '../assets/team6.jpg';
import team7 from '../assets/team7.jpg';
import team8 from '../assets/team8.jpg';
import team9 from '../assets/team9.jpg';
import team10 from '../assets/team10.jpg';

// Your official solid airplane icon
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function Team() {
  const scrollRef = useRef(null);

  const teamData = [
    { name: "Camaria Dulá", role: "Fundadora & Diretora Geral", img: team1 },
    { name: "Mauro Gouveia", role: "Gestor Comercial", img: team2 },
    { name: "Shirley Julaia", role: "Coordenadora de Operações", img: team3 },
    { name: "João Antunes", role: "Assistente Administrativo", img: team4 },
    { name: "Abdul R. Remane", role: "Consultor de Viagens", img: team5 },
    { name: "Madalena Mazive", role: "Consultora de Viagens", img: team6 },
    { name: "Abílio Nhantumbo", role: "Financeiro", img: team7 },
    { name: "Anyka Antunes", role: "Assistente Administrativa", img: team8 },
    { name: "Adílio Gouveia", role: "Gestor de Marketing", img: team9 },
    { name: "António Manhagachaia", role: "Auxiliar de Escritório", img: team10 }
  ];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <section className="position-relative" style={{ backgroundColor: '#F4F9F8' }}>
      
      <div 
        className="position-absolute top-0 start-0 w-100" 
        style={{ 
          height: '60%', 
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(30, 30, 30, 0.75)' }}></div>
      </div>

      <div className="container position-relative py-5" style={{ zIndex: 2 }}>
        
        {/* ROW 1: Airplane Pill on its own row */}
        <div className="row mb-3 pt-4">
          <div className="col-12 text-white">
            <div className="d-inline-flex align-items-center border border-white border-opacity-50 rounded-pill px-3 py-1 small text-uppercase fw-medium">
              <PlaneIcon />
              Nossa Equipa
            </div>
          </div>
        </div>

        {/* ROW 2: Title and Paragraph aligned to the top (align-items-start) */}
        <div className="row align-items-start mb-5">
          
          {/* Title on the Left */}
          <div className="col-lg-6 text-white mb-4 mb-lg-0">
            <h2 className="display-5 fw-bold mb-0">Conheça os Nossos Especialistas</h2>
          </div>
          
          {/* Paragraph and Buttons on the Right */}
          <div className="col-lg-6 text-white d-flex flex-column align-items-lg-end text-lg-end">
            <p className="mb-4 opacity-75 lh-lg" style={{ maxWidth: '90%' }}>
              Trabalhamos em conjunto com as melhores companhias aéreas e fornecedores globais para garantir que a sua experiência de viagem seja segura, confortável e inesquecível.
            </p>
            
            <div className="d-flex gap-2 mt-auto">
              <button 
                onClick={scrollLeft}
                className="btn team-btn-hover rounded-circle d-flex align-items-center justify-content-center text-white border-0 shadow-sm" 
                style={{ width: '45px', height: '45px' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
              </button>
              <button 
                onClick={scrollRight}
                className="btn team-btn-hover rounded-circle d-flex align-items-center justify-content-center text-white border-0 shadow-sm" 
                style={{ width: '45px', height: '45px' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                </svg>
              </button>
            </div>
          </div>

        </div>

        <div 
          className="d-flex team-scroll-container overflow-auto gap-4 pb-4 px-1" 
          ref={scrollRef}
          style={{ snapType: 'x mandatory' }}
        >
          {teamData.map((member, index) => (
            <div 
              key={index} 
              className="card border-0 rounded-4 p-3 shadow-sm flex-shrink-0 card-hover-zoom" 
              style={{ width: '320px', backgroundColor: '#ffffff', scrollSnapAlign: 'start' }}
            >
              <div className="position-relative">
                <img 
                  src={member.img} 
                  alt={member.name}
                  className="w-100 rounded-4" 
                  style={{ height: '280px', objectFit: 'cover' }}
                />
              </div>
              
              <div className="card-body text-center pt-4 pb-2 px-0">
                <h5 className="fw-bold mb-1" style={{ color: '#002B36' }}>{member.name}</h5>
                <p className="text-muted small mb-0">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .team-btn-hover {
          background-color: #00A88F !important;
          transition: all 0.3s ease;
        }
        .team-btn-hover:hover {
          background-color: #004343 !important;
          transform: translateY(-2px);
        }

        .card-hover-zoom {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card-hover-zoom:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
        }

        /* Hide scrollbar for a cleaner look while keeping functionality */
        .team-scroll-container::-webkit-scrollbar {
          display: none;
        }
        .team-scroll-container {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}