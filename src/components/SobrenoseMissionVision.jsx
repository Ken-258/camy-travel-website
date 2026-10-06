import React from 'react';

export default function SobrenoseMissionVision() {
  return (
    <section className="py-5" style={{ backgroundColor: '#F4F9F8' }}>
      <div className="container py-4">
        
        {/* VISÃO & MISSÃO */}
        <div className="row g-4 mb-5">
          <div className="col-lg-6">
            <div className="p-5 h-100 rounded-4 bg-white shadow-sm border border-light transition-card">
              <div className="mb-4" style={{ color: '#00A88F' }}>
                <i className="bi bi-eye-fill" style={{ fontSize: '2.5rem' }}></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">A Nossa Visão</h3>
              <p className="text-muted lh-lg mb-0">
                Tornar-se o destino principal para serviços de viagem, incluindo pacotes turísticos e serviços relacionados. Primando-se pela qualidade, profissionalismo e responsabilidade, com o objetivo de satisfazer os seus clientes e contribuir para o desenvolvimento do país.
              </p>
            </div>
          </div>
          
          <div className="col-lg-6">
            <div className="p-5 h-100 rounded-4 bg-white shadow-sm border border-light transition-card">
              <div className="mb-4" style={{ color: '#00A88F' }}>
                <i className="bi bi-bullseye" style={{ fontSize: '2.5rem' }}></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">A Nossa Missão</h3>
              <p className="text-muted lh-lg mb-0">
                Ser uma agência para todos os serviços relacionados com viagens e turismo, com excelente qualidade a um preço competitivo, utilizando fornecedores credíveis e credenciados, garantindo um atendimento ágil e eficiente.
              </p>
            </div>
          </div>
        </div>

        {/* EQUIPA DE GESTÃO */}
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <div className="p-5 rounded-4 shadow-sm border border-light" style={{ backgroundColor: '#ffffff' }}>
              <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '70px', height: '70px', backgroundColor: 'rgba(0, 168, 143, 0.1)', color: '#00A88F' }}>
                <i className="bi bi-people-fill fs-3"></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">Equipa de Gestão</h3>
              <p className="text-muted lh-lg mb-0">
                A equipe de gestão da Camy Travel Advisor é composta por profissionais que possuem sólida experiência no setor de viagens e turismo, atuando há mais de 20 anos nesta área, com excelente formação e motivados para oferecer um serviço de alta qualidade aos seus clientes.
              </p>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .transition-card {
          transition: all 0.3s ease;
        }
        .transition-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.08) !important;
        }
      `}</style>
    </section>
  );
}