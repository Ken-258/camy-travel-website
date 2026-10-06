import React, { useState } from 'react';
import maputoBg from '../assets/maputo-bg.jpg';

// Temporary placeholders for Eventos
import dest1 from '../assets/dest1.jpg';
import dest2 from '../assets/dest2.jpg';
import dest3 from '../assets/dest3.jpg';
import dest4 from '../assets/dest4.jpg';

// Corporate Images
import corpHero from '../assets/corp-hero-airport.jpg';
import corpDoc from '../assets/corp-documents.jpg';
import corpTransfer from '../assets/corp-transfer.jpg';
import corpHotel from '../assets/corp-hotel.jpg';

// Leisure Images
import lazerHero from '../assets/lazer-hero-beach.jpg';
import lazerCouple from '../assets/lazer-couple.jpg';
import lazerSafari from '../assets/lazer-safari.jpg';
import lazerResort from '../assets/lazer-resort.jpg';

// Exact SVG Icons
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
  </svg>
);
const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
    <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z"/>
  </svg>
);
const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
  </svg>
);
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
    <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.414-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
  </svg>
);
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

const CardArrowIcon = ({ active }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    fill="none" 
    viewBox="0 0 24 24"
    style={{
      transform: active ? 'rotate(-90deg)' : 'rotate(90deg)',
      transition: 'transform 0.3s ease'
    }}
  >
    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4"/>
  </svg>
);

export default function ServiceDetails() {
  const [activeService, setActiveService] = useState(null);

  const servicesContent = [
    {
      id: 'corporativo',
      title: 'Corporativo',
      icon: <i className="bi bi-briefcase-fill fs-2 mb-2 d-block"></i>,
      images: [corpHero, corpDoc, corpTransfer, corpHotel],
      intro: 'Sabemos que no mundo dos negócios, tempo é dinheiro. Os nossos serviços corporativos foram desenhados ao pormenor para garantir que a sua equipa viaje com a máxima eficiência, conforto e segurança, permitindo que o foco se mantenha exclusivamente nos resultados da sua empresa.',
      bullets: [
        'Passagens aéreas',
        'Assistência na tramitação de vistos',
        'Assistência na obtenção de passaportes',
        'Reserva de hoteis',
        'Aluguer de carros',
        'Transferes',
        'Emissão de carta de condução Internacional',
        'Seguro de viagem',
        'Check-in online',
        'Assistência no embarque individual e em grupo',
        'Reservas de comboio e de autocarro',
        'Fretamento de aviões e helicopteros'
      ],
      conclusion: 'Deixe a burocracia connosco. A Camy Travel atua como o seu braço direito na logística empresarial, oferecendo um atendimento ágil e um suporte contínuo para que as suas viagens de negócios decorram sem imprevistos.'
    },
    {
      id: 'lazer',
      title: 'Lazer',
      icon: <i className="bi bi-sun-fill fs-2 mb-2 d-block"></i>,
      images: [lazerHero, lazerCouple, lazerSafari, lazerResort],
      intro: 'Chegou o momento de relaxar e colecionar memórias inesquecíveis. Seja uma escapadinha de fim de semana ou as férias de sonho com a família, tratamos de toda a logística para que a sua única preocupação seja fazer as malas e desfrutar da paisagem.',
      bullets: [
        'Passagens aéreas',
        'Assistência na tramitação de vistos',
        'Assistência na obtenção de passaportes',
        'Reserva de hoteis / resorts / pousadas',
        'Aluguer de carros',
        'Transferes',
        'Emissão de carta de condução Internacional',
        'Seguro de viagem',
        'Check-in online',
        'Reservas de comboio e de autocarro',
        'Pacotes turísticos',
        'Opções de passeios turisticos e cruzeiros'
      ],
      conclusion: 'Cada destino tem a sua magia e nós queremos que a viva plenamente. Com o nosso apoio dedicado, garantimos as melhores tarifas e um acompanhamento excecional desde a partida até ao seu regresso a casa.'
    },
    {
      id: 'eventos',
      title: 'Eventos',
      icon: <i className="bi bi-calendar-star-fill fs-2 mb-2 d-block"></i>,
      images: [dest1, dest2, dest3, dest4],
      intro: 'O sucesso de um grande evento começa numa organização impecável. A nossa equipa possui a experiência necessária para estruturar e coordenar os seus eventos institucionais, garantindo que cada detalhe logístico seja executado com rigor.',
      bullets: [
        'Organização de conferências',
        'Organização de Team-building',
        'Organização de workshops'
      ],
      conclusion: 'Transformamos as suas ideias em eventos de sucesso. Ao confiar a logística à Camy Travel, assegura um ambiente perfeitamente estruturado, promovendo a integração e o crescimento da sua equipa de forma memorável.'
    }
  ];

  const handleToggle = (id) => {
    const isOpening = activeService !== id;
    setActiveService(isOpening ? id : null);

    // UX FIX: Smooth scroll to the clicked card if we are opening it
    if (isOpening) {
      setTimeout(() => {
        const element = document.getElementById(`service-card-${id}`);
        if (element) {
          // 120px offset ensures it scrolls just below the fixed navbar
          const y = element.getBoundingClientRect().top + window.scrollY - 120; 
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 50); // Tiny delay allows the DOM to render the new expanded folder first
    }
  };

  const renderBulletsInColumns = (bullets) => {
    const third = Math.ceil(bullets.length / 3);
    const cols = [
      bullets.slice(0, third),
      bullets.slice(third, third * 2),
      bullets.slice(third * 2)
    ];

    return (
      <div className="row g-4 mt-2 mb-5">
        {cols.map((col, colIndex) => (
          <div className="col-md-4" key={colIndex}>
            <ul className="list-unstyled">
              {col.map((bullet, i) => (
                <li key={i} className="mb-3 d-flex align-items-start text-dark small fw-medium">
                  <span style={{ color: '#00A88F', marginTop: '2px' }}><PlaneIcon /></span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  const activeContent = servicesContent.find(s => s.id === activeService);

  const getExpandedBoxRadius = () => {
    if (activeService === 'corporativo') return '0 1rem 1rem 1rem'; 
    if (activeService === 'eventos') return '1rem 0 1rem 1rem'; 
    return '1rem'; 
  };

  // Helper function to render the expanded view block
  const renderExpandedView = (isMobile) => {
    if (!activeContent) return null;
    
    return (
      <div 
        className={`service-expanded-content folder-expand p-4 p-md-5 shadow-sm ${isMobile ? 'd-block d-md-none' : 'd-none d-md-block'}`}
        style={isMobile ? { borderRadius: '0 0 1rem 1rem', marginTop: '-1rem', position: 'relative', zIndex: 0 } : { borderRadius: getExpandedBoxRadius() }}
      >
        <img 
          src={activeContent.images[0]} 
          alt="Service Highlight" 
          loading="lazy"
          decoding="async"
          className="w-100 rounded-4 mb-4 mt-4" 
          style={{ height: '250px', objectFit: 'cover' }} 
        />

        <h2 className="fw-bold mb-3 text-dark">{activeContent.title}</h2>
        <p className="text-muted lh-lg mb-5">{activeContent.intro}</p>

        <div className="row g-3 mb-5">
          <div className="col-md-4">
            <img 
              src={activeContent.images[1]} 
              alt="Detail 1" 
              loading="lazy"
              decoding="async"
              className="w-100 rounded-4 shadow-sm" 
              style={{ height: '150px', objectFit: 'cover' }} 
            />
          </div>
          <div className="col-md-4">
            <img 
              src={activeContent.images[2]} 
              alt="Detail 2" 
              loading="lazy"
              decoding="async"
              className="w-100 rounded-4 shadow-sm" 
              style={{ height: '150px', objectFit: 'cover' }} 
            />
          </div>
          <div className="col-md-4">
            <img 
              src={activeContent.images[3]} 
              alt="Detail 3" 
              loading="lazy"
              decoding="async"
              className="w-100 rounded-4 shadow-sm" 
              style={{ height: '150px', objectFit: 'cover' }} 
            />
          </div>
        </div>

        <h4 className="fw-bold mb-3 text-dark">Serviços Incluídos</h4>
        {renderBulletsInColumns(activeContent.bullets)}

        <div className="p-4 mt-4 rounded-4 shadow-sm border border-light" style={{ backgroundColor: '#ffffff' }}>
          <p className="text-muted fst-italic mb-0 lh-lg">{activeContent.conclusion}</p>
        </div>
      </div>
    );
  };

  return (
    <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
      <div className="container py-4">
        <div className="row g-5 align-items-start">
          
          <div className="col-lg-8">
            <div className="row g-3" style={{ position: 'relative', zIndex: 10 }}>
              {servicesContent.map((service) => (
                <React.Fragment key={service.id}>
                  {/* Added ID here so we have a target to scroll to */}
                  <div className="col-md-4" id={`service-card-${service.id}`}>
                    <div style={{ height: '100%', paddingBottom: activeService === service.id ? '0' : '24px' }} className="mobile-card-wrapper">
                      <div 
                        className={`card text-center h-100 p-4 pt-5 transition-card ${activeService === service.id ? 'active-tab-card' : 'inactive-tab-card shadow-sm'}`}
                        onClick={() => handleToggle(service.id)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="icon-container">
                          {service.icon}
                        </div>
                        
                        <h5 className="fw-bold mb-4 text-dark">{service.title}</h5>
                        
                        <div className="mt-auto">
                          <div 
                            className={`rounded-circle d-inline-flex align-items-center justify-content-center transition-card ${activeService === service.id ? 'active-circle' : 'inactive-circle'}`}
                            style={{ width: '40px', height: '40px' }}
                          >
                            <CardArrowIcon active={activeService === service.id} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {activeService === service.id && (
                    <div className="col-12 d-block d-md-none mb-4">
                      {renderExpandedView(true)}
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {renderExpandedView(false)}
          </div>

          <div className="col-lg-4 position-sticky" style={{ top: '120px', zIndex: 10 }}>
            
            <div 
              className="card border-0 rounded-4 overflow-hidden mb-4"
              style={{ 
                backgroundImage: `url(${maputoBg})`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center',
                boxShadow: '0 15px 35px rgba(0,0,0,0.2)' 
              }}
            >
              <div className="card-body p-4 p-md-5 position-relative" style={{ backgroundColor: 'rgba(0, 67, 67, 0.92)' }}>
                <h3 className="text-white fw-bold mb-4 border-bottom border-light border-opacity-25 pb-4">
                  Já sabe por onde começar?
                </h3>
                
                <div className="d-flex flex-column gap-4 mb-5 text-white">
                  <div className="d-flex align-items-center">
                    <PhoneIcon />
                    <span className="fw-bold ms-3">+258 84 319 4150</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <EmailIcon />
                    <span className="fw-bold ms-3">info@camytravel.co.mz</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <LocationIcon />
                    <span className="fw-bold ms-3">Rua dos Escultores, Matola</span>
                  </div>
                </div>

                <button className="btn custom-btn-hover w-100 py-3 fw-bold rounded-pill text-white d-flex justify-content-between align-items-center px-4 border-0 shadow">
                  <span>Contacte-nos</span>
                  <span className="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4"/>
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            <div 
              className="card border-0" 
              style={{ 
                backgroundColor: '#004343', 
                borderRadius: '50px', 
                boxShadow: '0 15px 35px rgba(0,0,0,0.15)' 
              }}
            >
              <div className="card-body p-3 d-flex align-items-center justify-content-center">
                <h5 className="text-white fw-bold mb-0 me-4">Siga-nos:</h5>
                <div className="d-flex align-items-center">
                  <a href="#" className="btn btn-light rounded-circle d-flex align-items-center justify-content-center p-0 shadow-sm me-2" style={{ width: '35px', height: '35px' }}>
                    <FacebookIcon />
                  </a>
                  <a href="#" className="btn btn-light rounded-circle d-flex align-items-center justify-content-center p-0 shadow-sm" style={{ width: '35px', height: '35px' }}>
                    <InstagramIcon />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        .transition-card {
          transition: all 0.3s ease;
        }

        .inactive-tab-card {
          background-color: #ffffff;
          border: 1px solid #e9ecef;
          border-radius: 1rem;
        }
        .inactive-tab-card .icon-container {
          color: #00A88F;
        }
        .inactive-circle {
          background-color: #e9ecef;
          color: #adb5bd;
        }
        .inactive-tab-card:hover {
          transform: translateY(-3px);
          border-color: #00A88F;
        }

        .active-tab-card {
          background-color: #F4F9F8 !important;
          border: none !important;
          box-shadow: inset 0px 8px 12px rgba(0, 0, 0, 0.05) !important;
          border-radius: 1rem 1rem 0 0 !important;
          margin-bottom: -24px !important; 
          padding-bottom: 48px !important; 
          position: relative;
          z-index: 10 !important; 
        }
        .active-tab-card .icon-container {
          color: #00A88F;
        }
        .active-circle {
          background-color: #00A88F;
          color: #ffffff;
        }

        .service-expanded-content {
          background-color: #F4F9F8;
          position: relative;
          z-index: 1;
        }

        /* NEW PREMIUM FOLDER ANIMATION */
        .folder-expand {
          animation: folderExpandAnim 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transform-origin: top center;
        }
        @keyframes folderExpandAnim {
          0% { 
            opacity: 0; 
            transform: translateY(-20px) scaleY(0.98);
          }
          100% { 
            opacity: 1; 
            transform: translateY(0) scaleY(1); 
          }
        }

        .custom-btn-hover {
          background-color: #00A88F;
          transition: all 0.3s ease;
        }
        .custom-btn-hover:hover {
          background-color: #004343 !important;
          transform: translateY(-2px);
        }

        /* MOBILE FIXES */
        @media (max-width: 767px) {
          .active-tab-card {
            margin-bottom: 0 !important;
            padding-bottom: 1.5rem !important;
            border-radius: 1rem 1rem 0 0 !important; 
          }
          .mobile-card-wrapper {
            padding-bottom: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}