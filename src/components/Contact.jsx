import { useState } from 'react';
import bgImage from '../assets/maputo-bg.jpg';

// Reusable Icons
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z" />
  </svg>
);

const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
    <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414zM0 4.697v7.104l5.803-3.558zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586zm3.436-.586L16 11.801V4.697z" />
  </svg>
);

const initialContactForm = {
  nome: '',
  contacto: '',
  email: '',
  mensagem: '',
};

export default function Contact() {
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
          subject: `Nova Mensagem de Contacto - ${contactForm.nome.trim()}`,
          from_name: 'Camy Travel Website',
          form_type: 'Mensagem de Contacto',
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
      console.error('Contact Web3Forms error:', err);
      setStatus({
        type: 'error',
        message: 'Não foi possível enviar a mensagem. Tente novamente mais tarde.',
      });
    } finally {
      setIsSubmitting(false);
    }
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
          zIndex: 0,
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

              <h2 className="display-4 fw-bold mb-4 lh-sm">Planeie a Sua Próxima Viagem Inesquecível</h2>

              <p className="mb-5 opacity-75 lh-lg w-100 pe-lg-4">
                Na Camy Travel, cuidamos de todos os detalhes da sua viagem para que possa desfrutar sem preocupações.
                Fale connosco e comece já a planear o seu próximo destino.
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
            </div>
          </div>

          {/* Right Column: Glassmorphism Form Card */}
          <div className="col-lg-6">
            <div
              className="p-5 rounded-4 h-100 d-flex flex-column justify-content-center"
              style={{
                backgroundColor: 'rgba(0, 168, 143, 0.1)',
                backdropFilter: 'blur(12px)',
              }}
            >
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