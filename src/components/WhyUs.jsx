import dest1 from '../assets/dest1.jpg'; 
import dest2 from '../assets/dest2.jpg';

// Standardized Plane Icon (18x18)
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function WhyUs() {
  const reasons = [
    {
      number: "01",
      title: "Orientação Especializada",
      desc: "Somos uma agência credenciada pela IATA e AVITUM, oferecendo suporte com uma equipa que actua há mais de 20 anos no sector.",
      isDark: true
    },
    {
      number: "02",
      title: "Pacotes e Tarifas Competitivas",
      desc: "Acesso a mais de 600 companhias aéreas mundiais, garantindo excelente qualidade a um preço altamente competitivo e flexível.",
      isDark: false
    },
    {
      number: "03",
      title: "Suporte ao Cliente 24/7",
      desc: "Atendimento altamente personalizado que inclui uma linha de emergência 24/7, indo até ao seu local de trabalho se necessário.",
      isDark: true
    },
    {
      number: "04",
      title: "Experiência de Viagem Perfeita",
      desc: "Mais do que conectar pessoas, transformamos viagens numa ocasião prazerosa, pautando pela excelência, integridade e eficiência.",
      isDark: false
    }
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container py-5">
        
        <div className="row g-5 align-items-stretch">
          
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="position-relative w-100 h-100" style={{ minHeight: '590px' }}>
              
              <img 
                src={dest1} 
                alt="Destino Turístico" 
                className="position-absolute top-0 start-0" 
                style={{ 
                  width: '100%', 
                  height: '75%', 
                  objectFit: 'cover', 
                  border: '20px solid #ffffff', 
                  borderRadius: '40px',
                  zIndex: 1 
                }} 
              />

              <img 
                src={dest2} 
                alt="Turista" 
                className="position-absolute bottom-0 end-0" 
                style={{ 
                  width: '65%', 
                  height: '45%', 
                  objectFit: 'cover', 
                  border: '20px solid #ffffff',
                  borderRadius: '40px',
                  zIndex: 2 
                }} 
              />
              
              {/* Box Color Reverted to Original #0A3B32 */}
              <div 
                className="position-absolute bottom-0 start-0 d-flex flex-column justify-content-center align-items-center text-center text-white" 
                style={{ 
                  width: '35%', 
                  height: '25%', 
                  backgroundColor: '#0A3B32', 
                  border: '20px solid #ffffff',
                  borderRadius: '40px',
                  zIndex: 3 
                }}
              >
                <h2 className="display-4 fw-bold mb-0 lh-1">20+</h2>
                <p className="small mb-0 mt-1 px-2">Anos de experiência</p>
              </div>

            </div>
          </div>

          <div className="col-lg-6 ps-lg-5 d-flex flex-column justify-content-between">
            
            <div>
              {/* Uniformized Airplane Pill */}
              <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-3 bg-transparent">
                <PlaneIcon />
                <span className="small fw-medium">Porquê Escolher-nos</span>
              </div>
              
              {/* Uniformized Title */}
              <h2 className="display-5 fw-bold text-dark mb-4 mt-0">
                Porque a Sua Viagem Está Segura Connosco
              </h2>
              
              {/* Uniformized Paragraph */}
              <p className="text-muted small mb-4">
                Mais do que conectar pessoas e lugares, criamos oportunidades, transformando as viagens de turismo ou de negócios numa ocasião prazerosa com o nosso suporte e apoio em tempo integral.
              </p>
            </div>

            <div className="d-flex flex-column gap-4 mt-auto">
              {reasons.map((reason, index) => (
                <div key={index} className="d-flex align-items-start">
                  <div 
                    className="fw-bold me-4 lh-1" 
                    style={{ 
                      fontSize: '3.5rem', 
                      /* Reverted to original deep green #0A3B32 */
                      color: reason.isDark ? '#0A3B32' : '#E6F0EE'
                    }}
                  >
                    {reason.number}
                  </div>
                  <div>
                    {/* Uniformized title styling */}
                    <h5 className="fw-bold mb-2 text-dark">{reason.title}</h5>
                    <p className="text-muted small mb-0 lh-base">{reason.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}