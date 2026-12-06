import bgImage from '../assets/maputo-bg.jpg'; 

// Reusable Icons
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
  </svg>
);

const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
    <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z"/>
  </svg>
);

export default function Contact() {
  const inputStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    border: 'none',
    color: 'white',
    padding: '16px 20px',
    borderRadius: '8px'
  };

  return (
    <section className="position-relative py-5">
      
      {/* Background Image & Dark Overlay */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100" 
        style={{ 
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(25, 30, 40, 0.85)' }}></div>
      </div>

      <div className="container position-relative py-5" style={{ zIndex: 1 }}>
        <div className="row align-items-stretch g-5">
          
          {/* Left Column: Text & Contact Info */}
          <div className="col-lg-6 text-white pe-lg-5 d-flex flex-column justify-content-center">
            <div>
              <div className="d-inline-flex align-items-center border border-light border-opacity-50 rounded-pill px-3 py-1 mb-4 small text-uppercase">
                <PlaneIcon />
                O Nosso Contacto
              </div>
              
              <h2 className="display-4 fw-bold mb-4 lh-sm">
                Planeie a Sua Próxima Aventura Inesquecível
              </h2>
              
              <p className="mb-5 opacity-75 lh-lg w-100 pe-lg-4">
                Na Camy Travel, cuidamos de todos os detalhes da sua viagem para que possa desfrutar sem preocupações. Fale connosco e comece já a planear o seu próximo destino.
              </p>

              {/* Contact Details Rows */}
              <div className="d-flex flex-column gap-4 mb-5">
                
                <div className="d-flex align-items-center gap-3">
                  <div 
                    className="d-flex align-items-center justify-content-center rounded-circle" 
                    style={{ width: '60px', height: '60px', backgroundColor: '#00A88F' }}
                  >
                    <PhoneIcon />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Se Precisar de ajuda</h5>
                    <p className="mb-0 opacity-75">+258 84 319 4150</p>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div 
                    className="d-flex align-items-center justify-content-center rounded-circle" 
                    style={{ width: '60px', height: '60px', backgroundColor: '#00A88F' }}
                  >
                    <EmailIcon />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Endereço de Email</h5>
                    <p className="mb-0 opacity-75">reservations@camytravel.co.mz</p>
                  </div>
                </div>
                
              </div>

              {/* Buttons Row - Botão Aumentado */}
              <div className="d-flex flex-wrap align-items-center gap-4">
                <button className="btn rounded-pill px-5 py-3 text-white fw-medium shadow-sm d-inline-flex align-items-center gap-3 border-0 fs-5" style={{ backgroundColor: '#00A88F' }}>
                  Contacte-nos agora
                  <span className="d-inline-flex bg-white text-dark rounded-circle justify-content-center align-items-center" style={{ width: '28px', height: '28px' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                      <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Glassmorphism Form Card */}
          <div className="col-lg-6">
            <div 
              className="p-5 rounded-4 h-100 d-flex flex-column justify-content-center" 
              style={{ 
                backgroundColor: 'rgba(0, 168, 143, 0.1)', /* O seu fundo verde transparente */
                backdropFilter: 'blur(12px)'
              }}
            >
              <h3 className="text-white fw-bold mb-4">Envie-nos Uma Mensagem</h3>
              
              <form>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <input type="text" className="form-control shadow-none" placeholder="Nome" style={inputStyle} />
                  </div>
                  <div className="col-md-6">
                    <input type="tel" className="form-control shadow-none" placeholder="Contacto" style={inputStyle} />
                  </div>
                </div>
                
                <div className="mb-3">
                  <input type="email" className="form-control shadow-none" placeholder="Email" style={inputStyle} />
                </div>
                
                <div className="mb-4">
                  <textarea className="form-control shadow-none" rows="5" placeholder="Mensagem" style={inputStyle}></textarea>
                </div>
                
                <button type="button" className="btn bg-white text-dark rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center justify-content-center gap-2 shadow-sm border-0 w-100 w-md-auto">
                  Enviar Mensagem
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                  </svg>
                </button>
              </form>
              
            </div>
          </div>

        </div>
      </div>
      
      <style>{`
        input:-webkit-autofill,
        textarea:-webkit-autofill {
            -webkit-box-shadow: 0 0 0 50px rgba(25, 30, 40, 0.8) inset !important;
            -webkit-text-fill-color: white !important;
        }
        ::placeholder {
          color: rgba(255, 255, 255, 0.6) !important;
          opacity: 1; 
        }
        .form-control:focus {
          background-color: rgba(255, 255, 255, 0.12) !important;
          color: white;
        }
      `}</style>
    </section>
  );
}