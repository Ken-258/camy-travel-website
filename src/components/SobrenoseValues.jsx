const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function SobrenoseValues() {
  const valuesData = [
    { title: 'Qualidade', desc: 'Rigor e excelência em cada detalhe do serviço prestado.' },
    { title: 'Profissionalismo', desc: 'Equipa sénior com mais de 20 anos de experiência acumulada.' },
    { title: 'Responsabilidade', desc: 'Compromisso absoluto com a segurança e bem-estar do cliente.' },
    { title: 'Integridade', desc: 'Transparência, ética e clareza em todas as nossas operações.' },
    { title: 'Eficiência', desc: 'Agilidade de resposta e suporte constante 24/7.' }
  ];

  return (
    <section className="py-5" style={{ backgroundColor: '#F4F9F8' }}>
      <div className="container py-5">
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-3 bg-transparent">
            <PlaneIcon />
            <span className="small fw-medium">Princípios</span>
          </div>
          <h2 className="display-5 fw-bold text-dark mb-3">Os Nossos Valores</h2>
          <p className="text-muted small mx-auto" style={{ maxWidth: '600px' }}>
            Os pilares fundamentais que guiam a nossa conduta e o relacionamento diário com os nossos clientes.
          </p>
        </div>
        
        <div className="row g-4 justify-content-center">
          {valuesData.name ? null : valuesData.map((val, idx) => (
            <div className="col-lg-4 col-md-6" key={idx}>
              <div className="p-4 rounded-4 h-100 shadow-sm border border-light transition-card text-center bg-white">
                <div className="fw-bold fs-4 mb-2" style={{ color: '#00A88F' }}>#0{idx + 1}</div>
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