import React from 'react';

// Standardized Plane Icon (18x18)
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function Services() {
  const servicesData = [
    {
      title: "Passagens Aéreas",
      desc: "As melhores rotas e tarifas do mercado para conectar você ao seu próximo destino.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" fill="#004343" className="bi bi-ticket-detailed" viewBox="0 0 16 16">
          <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
          <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
        </svg>
      )
    },
    {
      title: "Tramitação de vistos",
      desc: "Simplificamos a burocracia. Orientação completa e segura para facilitar a aprovação do seu visto.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" fill="none" stroke="#004343" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      )
    },
    {
      title: "Obtenção de Passaportes",
      desc: "Agilizamos todo o processo para que tenha o seu documento de viagem sem dores de cabeça.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" fill="#004343" className="bi bi-passport" viewBox="0 0 16 16">
          <path d="M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M6 8a2 2 0 1 1 4 0 2 2 0 0 1-4 0m-.5 4a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1z"/>
          <path d="M3.232 1.776A1.5 1.5 0 0 0 2 3.252v10.95c0 .445.191.838.49 1.11.367.422.908.688 1.51.688h8a2 2 0 0 0 2-2V4a2 2 0 0 0-1-1.732v-.47A1.5 1.5 0 0 0 11.232.321l-8 1.454ZM4 3h8a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1"/>
        </svg>
      )
    },
    {
      title: "Reserva de Hotéis",
      desc: "O conforto que você merece com opções perfeitas para o seu estilo e orçamento.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" fill="none" stroke="#004343" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
          <path d="M1 21h22" />
          <path d="M9 7h6" />
          <path d="M9 11h6" />
          <path d="M9 15h6" />
        </svg>
      )
    },
    {
      title: "Aluguer de Carros",
      desc: "Total liberdade e autonomia para você explorar o seu destino ao seu próprio ritmo.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" fill="none" stroke="#004343" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H5.3a2 2 0 0 0-1.6.8L1 11l-1 5v2h3M6 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm12 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container py-4">
        
        {/* 1. Airplane pill isolated on its own row */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 bg-transparent">
              <PlaneIcon />
              <span className="small fw-medium">Serviços</span>
            </div>
          </div>
        </div>

        {/* 2. Grid System: Title block and Service Cards perfectly aligned */}
        <div className="row g-4">
          
          {/* Main Title Block - Occupies the first col-lg-4 slot */}
          <div className="col-lg-4 d-flex flex-column">
             <h2 className="display-5 fw-bold text-dark mb-4 mt-0">
               Nossos Serviços<br/>de Viagem
             </h2>
             <p className="text-muted mb-4 small">
               Soluções completas e personalizadas para a sua próxima aventura. Deixe o planeamento connosco e viaje com total tranquilidade e segurança.
             </p>
             <div>
               <button className="btn custom-btn-hover rounded-pill px-4 py-2 text-white fw-medium shadow-sm">
                 Ver Todos Serviços &rarr;
               </button>
             </div>
          </div>

          {/* Map through the cards dynamically */}
          {servicesData.map((svc, index) => (
            <div className="col-lg-4" key={index}>
              {/* 3. Cards forced to uniform h-100 size and flex-column structure */}
              <div className="card border-0 rounded-4 p-4 h-100 shadow-sm" style={{ backgroundColor: '#F4F9F8' }}>
                <div className="mb-4">
                  {svc.icon}
                </div>
                {/* Standardized h5 size for titles */}
                <h5 className="fw-bold mb-3">{svc.title}</h5>
                {/* Standardized small text-muted paragraphs without lh-lg */}
                <p className="text-muted small mb-4 flex-grow-1">{svc.desc}</p>
                {/* Standardized custom-btn-hover bottom buttons */}
                <button 
                  className="btn custom-btn-hover rounded-pill px-4 py-2 text-white fw-medium shadow-sm mt-auto text-start" 
                  style={{ width: 'fit-content' }}
                >
                  Saber Mais &rarr;
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
      
      {/* Universal Button Hover Styling */}
      <style>{`
        .custom-btn-hover {
          background-color: #00A88F;
          transition: all 0.3s ease;
        }
        .custom-btn-hover:hover {
          background-color: #004343 !important;
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
}