import { useRef } from 'react';
import bgImage from '../assets/maputo-bg.jpg'; // Using your port image
import teamPlaceholder from '../assets/team.jpg';

// Your official solid airplane icon
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function Team() {
  const scrollRef = useRef(null);

  const teamData = [
    { name: "Camaria Dulá", role: "Fundadora & Diretora Geral", img: teamPlaceholder },
    { name: "Mauro Gouveia", role: "Gestor Comercial", img: teamPlaceholder },
    { name: "Shirley Julaia", role: "Coordenadora de Operações", img: teamPlaceholder },
    { name: "João Antunes", role: "Assistente Administrativo", img: teamPlaceholder },
    { name: "Abdul R. Remane", role: "Consultor de Viagens", img: teamPlaceholder },
    { name: "Madalena Mazive", role: "Consultora de Viagens", img: teamPlaceholder },
    { name: "Abílio Nhantumbo", role: "Financeiro", img: teamPlaceholder },
    { name: "Anyka Antunes", role: "Assistente Administrativa", img: teamPlaceholder },
    { name: "Adílio Gouveia", role: "Gestor de Marketing", img: teamPlaceholder },
    { name: "António Manhagachaia", role: "Auxiliar de Escritório", img: teamPlaceholder }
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
      
      {/* Top Background Half - Dark overlay exactly like inspo */}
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
        
        {/* Header Section */}
        <div className="row align-items-center mb-5 pt-4">
          
          <div className="col-lg-6 text-white mb-4 mb-lg-0">
            <div className="d-inline-flex align-items-center border border-light border-opacity-50 rounded-pill px-3 py-1 mb-3 text-uppercase" style={{ fontSize: '0.85rem' }}>
              <PlaneIcon />
              Nossa Equipa
            </div>
            {/* Removed serif font override so it inherits global font */}
            <h2 className="display-5 fw-bold mb-0">Conheça os Nossos Especialistas</h2>
          </div>
          
          <div className="col-lg-6 text-white d-flex flex-column align-items-lg-end text-lg-end">
            {/* Removed 'small' and added 'fs-6' to increase font size */}
            <p className="mb-4 w-75 opacity-75 lh-lg fs-6">
              Trabalhamos em conjunto com as melhores companhias aéreas e fornecedores globais para garantir que a sua experiência de viagem seja segura, confortável e inesquecível.
            </p>
            
            <div className="d-flex gap-2">
              <button 
                onClick={scrollLeft}
                className="btn rounded-circle d-flex align-items-center justify-content-center text-white border-0 shadow-sm" 
                style={{ width: '45px', height: '45px', backgroundColor: '#004343' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
                </svg>
              </button>
              <button 
                onClick={scrollRight}
                className="btn rounded-circle d-flex align-items-center justify-content-center text-white border-0 shadow-sm" 
                style={{ width: '45px', height: '45px', backgroundColor: '#004343' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
                </svg>
              </button>
            </div>
          </div>

        </div>

        {/* Scrollable Cards Container */}
        <div 
          className="d-flex team-scroll-container overflow-auto gap-4 pb-4 px-1" 
          ref={scrollRef}
          style={{ snapType: 'x mandatory' }}
        >
          {teamData.map((member, index) => (
            <div 
              key={index} 
              className="card border-0 rounded-4 p-3 shadow-sm flex-shrink-0" 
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
                {/* Removed serif font override */}
                <h5 className="fw-bold mb-1" style={{ color: '#002B36' }}>{member.name}</h5>
                <p className="text-muted small mb-0">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}