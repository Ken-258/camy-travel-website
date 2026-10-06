const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function SobrenoseMissionVision() {
  return (
    <section className="py-5 bg-white">
      <div className="container py-5">
        
        {/* Left-Aligned Header Section */}
        <div className="mb-5">
          <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-3 bg-transparent" style={{ width: 'fit-content' }}>
            <PlaneIcon />
            <span className="small fw-medium">Estratégia e Liderança</span>
          </div>
          <h2 className="display-5 fw-bold text-dark mb-2">Missão, Visão e Equipa de Gestão</h2>
          <p className="text-muted small mb-0">
            Diretrizes fundamentais que impulsionam o nosso compromisso com a excelência.
          </p>
        </div>

        {/* Cards Row */}
        <div className="row g-4">
          
          <div className="col-lg-4">
            <div className="p-4 rounded-4 h-100 shadow-sm border border-light transition-card d-flex flex-column justify-content-between" style={{ backgroundColor: '#F4F9F8' }}>
              <div>
                <div className="d-inline-flex align-items-center text-white px-3 py-2 rounded-pill fw-bold mb-4 fs-6" style={{ backgroundColor: '#00A88F' }}>
                  Visão
                </div>
                <p className="text-muted small mb-0 lh-lg">
                  Tornar-se o destino principal para serviços de viagem, incluindo pacotes turísticos e serviços relacionados, primando pela qualidade, profissionalismo e responsabilidade para com o desenvolvimento do país.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="p-4 rounded-4 h-100 shadow-sm border border-light transition-card d-flex flex-column justify-content-between" style={{ backgroundColor: '#F4F9F8' }}>
              <div>
                <div className="d-inline-flex align-items-center text-white px-3 py-2 rounded-pill fw-bold mb-4 fs-6" style={{ backgroundColor: '#00A88F' }}>
                  Missão
                </div>
                <p className="text-muted small mb-0 lh-lg">
                  Ser uma agência para todos os serviços relacionados com viagens e turismo, com excelente qualidade a preço competitivo, utilizando fornecedores credíveis e facultando um atendimento ágil, diferenciado e eficiente.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="p-4 rounded-4 h-100 shadow-sm border border-light transition-card d-flex flex-column justify-content-between" style={{ backgroundColor: '#F4F9F8' }}>
              <div>
                <div className="d-inline-flex align-items-center text-white px-3 py-2 rounded-pill fw-bold mb-4 fs-6" style={{ backgroundColor: '#00A88F' }}>
                  Liderança
                </div>
                <p className="text-muted small mb-0 lh-lg">
                  A equipe de gestão da Camy Travel Advisor é composta por profissionais com sólida experiência no setor de viagens e turismo, atuando há mais de 20 anos, motivados para oferecer um serviço de alta qualidade.
                </p>
              </div>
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