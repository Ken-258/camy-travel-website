import { useState } from 'react';
import bgImage from '../assets/maputo-bg.jpg';

const initialContactForm = {
  nome: '',
  contacto: '',
  email: '',
  mensagem: '',
};

export default function ContactContent() {
  const [contactForm, setContactForm] = useState(initialContactForm);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const inputStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    border: 'none',
    color: 'white',
    padding: '16px 20px',
    borderRadius: '8px',
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus({
        type: 'error',
        message: 'Configuração em falta: defina VITE_WEB3FORMS_ACCESS_KEY.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Nova Mensagem (Contactos) - ${contactForm.nome.trim()}`,
          from_name: 'Camy Travel Website',
          form_type: 'Mensagem de Contacto (Página Contactos)',
          nome: contactForm.nome.trim(),
          contacto: contactForm.contacto.trim(),
          email: contactForm.email.trim(),
          replyto: contactForm.email.trim(),
          mensagem: contactForm.mensagem.trim(),
          botcheck: '',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Falha no envio');
      }

      setStatus({
        type: 'success',
        message: 'Mensagem enviada com sucesso. Obrigado pelo contacto.',
      });
      setContactForm(initialContactForm);
    } catch (err) {
      console.error('ContactContent Web3Forms error:', err);
      setStatus({
        type: 'error',
        message: 'Não foi possível enviar a mensagem. Tente novamente mais tarde.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-5" style={{ backgroundColor: '#ffffff' }}>
      <div className="container py-4">
        {/* TOP ROW: 3 Info Cards with exact #0A3B32 green */}
        <div className="row g-4 mb-5">
          {/* Phone Card */}
          <div className="col-lg-4">
            <div
              className="p-4 rounded-4 text-center text-white h-100 shadow-sm d-flex flex-column align-items-center justify-content-center"
              style={{ backgroundColor: '#0A3B32', minHeight: '200px' }}
            >
              <div
                className="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center mb-3"
                style={{ width: '55px', height: '55px' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path
                    fillRule="evenodd"
                    d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"
                  />
                </svg>
              </div>
              <h4 className="fw-bold mb-2">Phone:</h4>
              <p className="mb-0 opacity-75">+258 84 319 4150</p>
            </div>
          </div>

          {/* Email Card */}
          <div className="col-lg-4">
            <div
              className="p-4 rounded-4 text-center text-white h-100 shadow-sm d-flex flex-column align-items-center justify-content-center"
              style={{ backgroundColor: '#0A3B32', minHeight: '200px' }}
            >
              <div
                className="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center mb-3"
                style={{ width: '55px', height: '55px' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z" />
                </svg>
              </div>
              <h4 className="fw-bold mb-2">Email Address:</h4>
              <p className="mb-0 opacity-75">reservations@camytravel.co.mz</p>
            </div>
          </div>

          {/* Address Card */}
          <div className="col-lg-4">
            <div
              className="p-4 rounded-4 text-center text-white h-100 shadow-sm d-flex flex-column align-items-center justify-content-center"
              style={{ backgroundColor: '#0A3B32', minHeight: '200px' }}
            >
              <div
                className="bg-white text-dark rounded-circle d-flex align-items-center justify-content-center mb-3"
                style={{ width: '55px', height: '55px' }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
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
          <div
            className="col-lg-6 position-relative p-5 text-white d-flex flex-column justify-content-center"
            style={{ overflow: 'hidden' }}
          >
            {/* Background Image Layer */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                backgroundImage: `url(${bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: 0,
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
                zIndex: 1,
              }}
            ></div>

            {/* Form Content Wrapper */}
            <div className="position-relative" style={{ zIndex: 2 }}>
              <h3 className="text-white fw-bold mb-4">Envie-nos Uma Mensagem</h3>

              <form onSubmit={handleSubmit}>
                <input type="checkbox" name="botcheck" className="d-none" tabIndex="-1" autoComplete="off" />

                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="nome"
                      value={contactForm.nome}
                      onChange={handleChange}
                      required
                      className="form-control shadow-none"
                      placeholder="Nome"
                      style={inputStyle}
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="tel"
                      name="contacto"
                      value={contactForm.contacto}
                      onChange={handleChange}
                      required
                      className="form-control shadow-none"
                      placeholder="Contacto"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleChange}
                    required
                    className="form-control shadow-none"
                    placeholder="Email"
                    style={inputStyle}
                  />
                </div>

                <div className="mb-4">
                  <textarea
                    name="mensagem"
                    value={contactForm.mensagem}
                    onChange={handleChange}
                    required
                    className="form-control shadow-none"
                    rows="5"
                    placeholder="Mensagem"
                    style={inputStyle}
                  ></textarea>
                </div>

                {status.message && (
                  <div
                    role="alert"
                    className={`small mb-3 px-3 py-2 rounded-3 ${
                      status.type === 'success' ? 'bg-success bg-opacity-75 text-white' : 'bg-danger bg-opacity-75 text-white'
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn bg-white text-dark rounded-pill px-4 py-3 fw-bold d-inline-flex align-items-center justify-content-center gap-2 shadow-sm border-0 w-100 w-md-auto"
                >
                  {isSubmitting ? 'A enviar...' : 'Enviar Mensagem'}
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path
                      fillRule="evenodd"
                      d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"
                    />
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