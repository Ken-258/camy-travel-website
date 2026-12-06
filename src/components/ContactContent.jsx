import bgImage from '../assets/maputo-bg.jpg';

export default function ContactContent() {
  const inputStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    border: 'none',
    color: 'white',
    padding: '16px 20px',
    borderRadius: '8px'
  };

  return (
    <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
      <div className="container py-4">
        
        {/* TOP ROW: 3 Info Cards with exact #0A3B32 green */}
        <div className="row g-4 mb-5">
          
          {/* Phone Card */}
          <div className="col-lg-4">
            <div className="p-4 rounded-4 text-center text-white h-100 shadow-sm d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: '#0A3B32', minHeight: '200px' }}>
              <div className="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center mb-3" style={{ width: '55px', height: '55px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"/>
                </svg>
              </div>
              <h4 className="fw-bold mb-2">Phone:</h4>
              <p className="mb-0 opacity-75">+258 84 319 4150</p>
            </div>
          </div>

          {/* Email Card */}
          <div className="col-lg-4">
            <div className="p-4 rounded-4 text-center text-white h-100 shadow-sm d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: '#0A3B32', minHeight: '200px' }}>
              <div className="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center mb-3" style={{ width: '55px', height: '55px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z"/>
                </svg>
              </div>
              <h4 className="fw-bold mb-2">Email Address:</h4>
              <p className="mb-0 opacity-75">reservations@camytravel.co.mz</p>
            </div>
          </div>

          {/* Address Card */}
          <div className="col-lg-4">
            <div className="p-4 rounded-4 text-center text-white h-100 shadow-sm d-flex flex-column align-items-center justify-content-center" style={{ backgroundColor: '#0A3B32', minHeight: '200px' }}>
              <div className="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center mb-3" style={{ width: '55px', height: '55px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
                </svg>
              </div>
              <h4 className="fw-bold mb-2">Our Address:</h4>
              <p className="mb-0 opacity-75">Rua dos Escultores, Matola, Nº 146</p>
            </div>
          </div>

        </div>

        {/* BOTTOM ROW: Map on Left, Unified Glassmorphism Form on Right */}
        <div className="row g-0 rounded-4 overflow-hidden shadow-sm">
          
          {/* Left Column: Embedded Google Map */}
          <div className="col-lg-6 position-relative" style={{ minHeight: '450px' }}>
            <iframe 
  title="Camy Travel Location Map"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3587.2!2d32.4708125!3d-25.9718125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ee68f6ff52d061b%3A0x18c401a8ad9ba25!2sCamy%20Travel%20Advisor!5e0!3m2!1sen!2smz!4v1710000000000!5m2!1sen!2smz" 
  width="100%" 
  height="100%" 
  style={{ border: 0, minHeight: '450px' }} 
  allowFullScreen="" 
  loading="lazy" 
  referrerPolicy="no-referrer-when-downgrade"
></iframe>
          </div>

          {/* Right Column: Unified Glassmorphism Surface */}
          <div className="col-lg-6 position-relative p-5 text-white d-flex flex-column justify-content-center" style={{ overflow: 'hidden' }}>
            
            {/* Background Image Layer */}
            <div 
              className="position-absolute top-0 start-0 w-100 h-100" 
              style={{ 
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: 0
              }}
            >
              {/* Dark Overlay */}
              <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(25, 30, 40, 0.75)' }}></div>
            </div>

            {/* Glassmorphism Tint Overlay & Blur Layer (Whole Column) */}
            <div 
              className="position-absolute top-0 start-0 w-100 h-100" 
              style={{ 
                backgroundColor: 'rgba(0, 168, 143, 0.15)', 
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                zIndex: 1
              }}
            ></div>

            {/* Form Content Wrapper */}
            <div className="position-relative" style={{ zIndex: 2 }}>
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