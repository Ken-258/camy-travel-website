import dest1 from '../assets/dest1.jpg';

const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function SobrenoseStory() {
  return (
    <>
      {/* QUEM SOMOS */}
      <section className="py-5 bg-white">
        <div className="container py-5">
          <div className="row g-5 align-items-stretch">
            
            <div className="col-lg-6 d-flex flex-column justify-content-between">
              <div>
                <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-3 bg-transparent" style={{ width: 'fit-content' }}>
                  <PlaneIcon />
                  <span className="small fw-medium">Quem Somos</span>
                </div>
                
                <h2 className="display-5 fw-bold text-dark mb-4">
                  Agência Dinâmica, Credenciada e de Confiança Global
                </h2>
                
                <p className="text-muted small mb-3 lh-lg">
                  A <strong>Camy Travel Advisor</strong> é uma agência de viagens moçambicana que surgiu no mercado em 2015. Desde 2017 somos uma agência credenciada pela <strong>IATA</strong> (International Air Transport Association) e da <strong>AVITUM</strong> (Associação de Agentes de Viagens e Operadores Turísticos de Moçambique).
                </p>
                
                <p className="text-muted small mb-4 lh-lg">
                  Representamos em Moçambique o <em>Consolidador</em>, uma plataforma internacional de reservas que nos dá acesso a mais de 600 companhias aéreas mundiais. Apostamos na qualidade, competitividade e excelência, complementadas por um atendimento personalizado com linha telefónica de emergência disponível 24/7 e atendimento direto no seu local de trabalho quando necessário.
                </p>
              </div>

              <div className="p-4 rounded-4 border-start border-4 shadow-sm mt-3" style={{ backgroundColor: '#F4F9F8', borderColor: '#00A88F' }}>
                <p className="text-dark small fw-medium fst-italic mb-0">
                  "Mais do que conectar pessoas e lugares, criamos oportunidades, transformando as viagens de turismo ou de negócios numa ocasião prazerosa com suporte em tempo integral."
                </p>
              </div>
            </div>

            <div className="col-lg-6 d-flex align-items-stretch">
              <div className="w-100 h-100">
                <img 
                  src={dest1} 
                  alt="Camy Travel Destino" 
                  className="w-100 h-100 rounded-4 shadow-sm" 
                  style={{ objectFit: 'cover', minHeight: '100%' }} 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* A NOSSA HISTÓRIA */}
      <section className="py-5" style={{ backgroundColor: '#F4F9F8' }}>
        <div className="container py-5">
          <div className="row g-5 align-items-stretch">
            
            <div className="col-lg-6 order-2 order-lg-1 d-flex flex-column justify-content-between">
              <div className="row g-3 mb-4">
                <div className="col-6">
                  <div className="p-4 rounded-4 text-center h-100 shadow-sm bg-white border border-light d-flex flex-column justify-content-center">
                    <h3 className="fw-bold mb-1" style={{ color: '#00A88F', fontSize: '2.5rem' }}>20+</h3>
                    <p className="text-muted small fw-bold mb-0">Anos de Experiência da Fundadora</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-4 rounded-4 text-center h-100 shadow-sm bg-white border border-light d-flex flex-column justify-content-center">
                    <h3 className="fw-bold mb-1" style={{ color: '#00A88F', fontSize: '2.5rem' }}>10</h3>
                    <p className="text-muted small fw-bold mb-0">Colaboradores Especializados</p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 rounded-4 bg-white shadow-sm border border-light mt-auto">
                <p className="text-muted small mb-0 lh-lg">
                  Fundada por <strong>Camaria Dulá</strong> (pioneira e quadro sénior por 20 anos na Dana Agency) juntamente com a coordenação de <strong>Shirley Julaia</strong> (mais de 15 anos de experiência), a Camy Travel cresceu de uma equipa inicial de 3 pessoas para uma agência conceituada e eficiente no mercado.
                </p>
              </div>
            </div>

            <div className="col-lg-6 order-1 order-lg-2 d-flex flex-column justify-content-between">
              <div>
                <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-3 bg-transparent" style={{ width: 'fit-content' }}>
                  <PlaneIcon />
                  <span className="small fw-medium">A Nossa História</span>
                </div>
                
                <h2 className="display-5 fw-bold text-dark mb-4">
                  De um Pequeno Projeto a uma Referência Nacional
                </h2>
                
                <p className="text-muted small mb-3 lh-lg">
                  Em 2014, por insistência de familiares, amigos e da sua coordenadora, Camaria viu a oportunidade de abrir a sua própria agência. Enfrentaram vários desafios iniciais com persistência e confiança inabalável.
                </p>
              </div>
              
              <p className="text-muted small mb-0 lh-lg mt-auto">
                Hoje, passados mais de 10 anos, orgulhamo-nos de ser uma agência sólida, reconhecida pelo dinamismo, rigor técnico e excelência de atendimento prestado a cada cliente.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}