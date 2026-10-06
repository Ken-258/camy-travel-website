import React from 'react';
import maputoBg from '../assets/maputo-bg.jpg';

export default function SobreNosContent() {
  return (
    <>
      {/* MISSÃO & VISÃO SECTION */}
      <section className="container py-5 mt-4">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="p-5 h-100 rounded-4 transition-card border border-light" style={{ backgroundColor: '#F4F9F8' }}>
              <div className="mb-4" style={{ color: '#00A88F' }}>
                <i className="bi bi-bullseye" style={{ fontSize: '2.5rem' }}></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">A Nossa Missão</h3>
              <p className="text-muted lh-lg mb-0">
                Proporcionar serviços de viagens e turismo de alta qualidade, superando as expectativas dos nossos clientes através de um atendimento personalizado, inovação e compromisso com a excelência, tanto para viajantes a lazer quanto para corporativos.
              </p>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="p-5 h-100 rounded-4 transition-card border border-light" style={{ backgroundColor: '#F4F9F8' }}>
              <div className="mb-4" style={{ color: '#00A88F' }}>
                <i className="bi bi-eye-fill" style={{ fontSize: '2.5rem' }}></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">A Nossa Visão</h3>
              <p className="text-muted lh-lg mb-0">
                Ser reconhecida como a agência de viagens de referência em Moçambique e a principal escolha para gestão de viagens corporativas e organização de eventos, destacando-nos pela confiança, eficiência e paixão pelo que fazemos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALORES SECTION */}
      <section className="container py-5 mb-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-dark mb-3">Os Nossos Valores</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Os princípios que guiam cada reserva, cada roteiro e cada interação com os nossos clientes.
          </p>
        </div>
        
        <div className="row g-4 text-center">
          {[
            { icon: 'bi-shield-check', title: 'Confiança', desc: 'Transparência e ética em todos os nossos processos.' },
            { icon: 'bi-star-fill', title: 'Excelência', desc: 'Atenção aos mínimos detalhes para garantir a perfeição.' },
            { icon: 'bi-lightbulb-fill', title: 'Inovação', desc: 'Soluções modernas para facilitar a sua viagem.' },
            { icon: 'bi-heart-fill', title: 'Empatia', desc: 'Colocamo-nos no seu lugar para entender as suas necessidades.' }
          ].map((valor, index) => (
            <div className="col-md-3 col-sm-6" key={index}>
              <div className="p-4 rounded-4 bg-white h-100 shadow-sm border border-light transition-card">
                <div 
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                  style={{ width: '70px', height: '70px', backgroundColor: 'rgba(0, 168, 143, 0.1)', color: '#00A88F' }}
                >
                  <i className={`bi ${valor.icon} fs-3`}></i>
                </div>
                <h5 className="fw-bold text-dark">{valor.title}</h5>
                <p className="text-muted small mb-0">{valor.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section 
        className="py-5" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 67, 67, 0.92), rgba(0, 67, 67, 0.92)), url(${maputoBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="container py-5 text-center">
          <h2 className="fw-bold text-white mb-4">Pronto para a sua próxima aventura?</h2>
          <p className="text-white opacity-75 mx-auto mb-5 fs-5" style={{ maxWidth: '700px' }}>
            A nossa equipa de especialistas está à sua disposição para planear a sua viagem corporativa ou de lazer com a máxima dedicação.
          </p>
          <button className="btn custom-btn-primary rounded-pill px-5 py-3 fw-bold shadow-lg fs-5">
            Consulte um Agente Agora
          </button>
        </div>
      </section>

      <style>{`
        @import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css");

        .transition-card {
          transition: all 0.3s ease;
        }
        .transition-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.08) !important;
        }

        .custom-btn-primary {
          background-color: #00A88F;
          color: white;
          border: none;
          transition: all 0.3s ease;
        }
        .custom-btn-primary:hover {
          background-color: #004343;
          color: white;
          transform: translateY(-2px);
        }
      `}</style>
    </>
  );
}