import React from 'react';

export default function SobrenoseValues() {
  const valuesData = [
    { icon: 'bi-star-fill', title: 'Qualidade', desc: 'Rigor e excelência em cada detalhe do serviço prestado.' },
    { icon: 'bi-briefcase-fill', title: 'Profissionalismo', desc: 'Equipa sénior com mais de 20 anos de experiência acumulada.' },
    { icon: 'bi-shield-check', title: 'Responsabilidade', desc: 'Compromisso absoluto com a segurança e bem-estar do cliente.' },
    { icon: 'bi-gem', title: 'Integridade', desc: 'Transparência, ética e clareza em todas as nossas operações.' },
    { icon: 'bi-lightning-charge-fill', title: 'Eficiência', desc: 'Agilidade de resposta e suporte constante 24/7.' }
  ];

  return (
    <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
      <div className="container py-4">
        <div className="text-center mb-5">
          <span className="badge rounded-pill mb-3 px-3 py-2 fw-medium" style={{ backgroundColor: 'rgba(0, 168, 143, 0.1)', color: '#00A88F' }}>
            Nossos Princípios
          </span>
          <h2 className="fw-bold text-dark mb-3">Os Nossos Valores</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Os pilares fundamentais que guiam a nossa conduta e o relacionamento com os nossos clientes e parceiros.
          </p>
        </div>
        
        <div className="row g-4 justify-content-center">
          {valuesData.map((val, idx) => (
            <div className="col-lg-4 col-md-6" key={idx}>
              <div className="p-4 rounded-4 h-100 shadow-sm border border-light transition-card text-center" style={{ backgroundColor: '#F4F9F8' }}>
                <div 
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-4 mx-auto"
                  style={{ width: '65px', height: '65px', backgroundColor: '#00A88F', color: '#ffffff' }}
                >
                  <i className={`bi ${val.icon} fs-4`}></i>
                </div>
                <h5 className="fw-bold text-dark mb-2">{val.title}</h5>
                <p className="text-muted small mb-0 lh-base">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .transition-card {
          transition: all 0.3s ease;
        }
        .transition-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.06) !important;
        }
      `}</style>
    </section>
  );
}