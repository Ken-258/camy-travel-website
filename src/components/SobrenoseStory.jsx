import React from 'react';
import aboutStoryImg from '../assets/dest2.jpg';

export default function SobrenoseStory() {
  return (
    <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
      <div className="container py-4">
        
        {/* QUEM SOMOS SECTION */}
        <div className="row align-items-center g-5 mb-5 pb-5 border-bottom border-light">
          <div className="col-lg-6">
            <span className="badge rounded-pill mb-3 px-3 py-2 fw-medium" style={{ backgroundColor: 'rgba(0, 168, 143, 0.1)', color: '#00A88F' }}>
              Quem Somos
            </span>
            <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.5rem', lineHeight: '1.2' }}>
              Uma agência de viagens dinâmica, <span style={{ color: '#00A88F' }}>credenciada e global.</span>
            </h2>
            <p className="text-muted lh-lg mb-4">
              A <strong>Camy Travel Advisor</strong> é uma agência de viagens moçambicana que surgiu no mercado em 2015. Desde 2017 somos uma agência credenciada pela <strong>IATA</strong> (International Air Transport Association) e da <strong>AVITUM</strong> (Associação de Agentes de Viagens e Operadores Turísticos de Moçambique).
            </p>
            <p className="text-muted lh-lg mb-4">
              Representamos em Moçambique o <em>Consolidador</em>, uma plataforma internacional de reservas que nos dá acesso a mais de 600 companhias aéreas mundiais. Apostamos na qualidade, competitividade e excelência, complementadas por um atendimento personalizado com linha de emergência 24/7.
            </p>
            <div className="p-4 rounded-4 border-start border-4 shadow-sm" style={{ backgroundColor: '#F4F9F8', borderColor: '#00A88F' }}>
              <p className="text-dark fw-medium fst-italic mb-0">
                "Mais do que conectar pessoas e lugares, criamos oportunidades, transformando as viagens de turismo ou de negócios numa ocasião prazerosa com suporte em tempo integral."
              </p>
            </div>
          </div>
          
          <div className="col-lg-6">
            <div className="position-relative">
              <img 
                src={aboutStoryImg} 
                alt="Camy Travel Escritório" 
                className="img-fluid rounded-4 shadow-lg w-100"
                style={{ height: '480px', objectFit: 'cover' }}
              />
              <div className="position-absolute bottom-0 end-0 bg-white p-4 rounded-4 shadow-lg m-4 d-none d-sm-block border border-light">
                <div className="d-flex align-items-center gap-3">
                  <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-4" style={{ width: '60px', height: '60px', backgroundColor: '#00A88F' }}>
                    600+
                  </div>
                  <div>
                    <h5 className="fw-bold mb-0 text-dark">Companhias Aéreas</h5>
                    <p className="text-muted small mb-0">Acesso global garantido</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* A NOSSA HISTÓRIA SECTION */}
        <div className="row align-items-center g-5 pt-4">
          <div className="col-lg-6 order-2 order-lg-1">
            <div className="row g-3">
              <div className="col-6">
                <div className="p-4 rounded-4 text-center h-100 shadow-sm border border-light" style={{ backgroundColor: '#F4F9F8' }}>
                  <h3 className="fw-bold mb-1" style={{ color: '#00A88F', fontSize: '2.5rem' }}>20+</h3>
                  <p className="text-muted small fw-bold mb-0">Anos de Experiência da Fundadora</p>
                </div>
              </div>
              <div className="col-6">
                <div className="p-4 rounded-4 text-center h-100 shadow-sm border border-light" style={{ backgroundColor: '#F4F9F8' }}>
                  <h3 className="fw-bold mb-1" style={{ color: '#00A88F', fontSize: '2.5rem' }}>10</h3>
                  <p className="text-muted small fw-bold mb-0">Colaboradores Dedicados</p>
                </div>
              </div>
            </div>
            <div className="mt-4 p-4 rounded-4 bg-white shadow-sm border border-light">
              <p className="text-muted small mb-0 lh-lg">
                <strong>Fundada por Camaria Dulá</strong> (pioneira como consultora moçambicana na Dana Agency) juntamente com a coordenação de <strong>Shirley Julaia</strong> (mais de 15 anos de experiência), a Camy Travel cresceu de uma equipa inicial de 3 pessoas para uma agência conceituada no mercado moçambicano.
              </p>
            </div>
          </div>

          <div className="col-lg-6 order-1 order-lg-2">
            <span className="badge rounded-pill mb-3 px-3 py-2 fw-medium" style={{ backgroundColor: 'rgba(0, 168, 143, 0.1)', color: '#00A88F' }}>
              A Nossa História
            </span>
            <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.5rem', lineHeight: '1.2' }}>
              De uma pequena equipa a uma <span style={{ color: '#00A88F' }}>referência no setor.</span>
            </h2>
            <p className="text-muted lh-lg mb-4">
              Em 2014, por insistência de familiares, amigos e da sua equipa, Camaria viu a oportunidade de abrir a sua própria agência. Enfrentaram vários desafios com persistência e confiança.
            </p>
            <p className="text-muted lh-lg mb-0">
              Hoje, passados mais de 10 anos, orgulhamo-nos de ser uma agência reconhecida pela dinâmica, eficiência e profissionalismo inabalável perante cada cliente.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}