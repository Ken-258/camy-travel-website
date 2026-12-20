import { useState, useEffect } from 'react';
import { client, urlFor } from '../client';
import maputoBg from '../assets/maputo-bg.jpg';
import pack1 from '../assets/pack1.jpg';
import pack2 from '../assets/pack2.jpg';
import pack3 from '../assets/pack3.jpg';
import phoneIcon from '../assets/phone-icon.png';

const initialQuoteForm = {
  nome: '',
  contacto: '',
  email: '',
  destino: '',
  viagem: '',
  regresso: '',
};

export default function Hero() {
  const [flyers, setFlyers] = useState([]);
  const [quoteForm, setQuoteForm] = useState(initialQuoteForm);
  const [quoteStatus, setQuoteStatus] = useState({ type: '', message: '' });
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);

  useEffect(() => {
    const query = '*[_type == "heroFlyer"]';

    client
      .fetch(query)
      .then((data) => {
        const now = new Date();

        const validFlyers = data.filter((flyer) => {
          const isStarted = !flyer.startDate || new Date(flyer.startDate) <= now;
          const isNotExpired = !flyer.endDate || new Date(flyer.endDate) >= now;
          return isStarted && isNotExpired;
        });

        setFlyers(validFlyers);
      })
      .catch(console.error);
  }, []);

  const handleQuoteChange = (e) => {
    const { name, value } = e.target;
    setQuoteForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setQuoteStatus({ type: '', message: '' });

    if (quoteForm.viagem && quoteForm.regresso && quoteForm.regresso < quoteForm.viagem) {
      setQuoteStatus({
        type: 'error',
        message: 'A data de regresso deve ser igual ou posterior à data de viagem.',
      });
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setQuoteStatus({
        type: 'error',
        message: 'Configuração em falta: defina VITE_WEB3FORMS_ACCESS_KEY.',
      });
      return;
    }

    setIsSubmittingQuote(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Novo Pedido de Orçamento - ${quoteForm.destino.trim()}`,
          from_name: 'Camy Travel Website',
          form_type: 'Pedido de Orçamento',
          nome: quoteForm.nome.trim(),
          contacto: quoteForm.contacto.trim(),
          email: quoteForm.email.trim(),
          replyto: quoteForm.email.trim(),
          destino: quoteForm.destino.trim(),
          viagem: quoteForm.viagem,
          regresso: quoteForm.regresso,
          botcheck: '',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Falha no envio');
      }

      setQuoteStatus({
        type: 'success',
        message: 'Pedido de cotação enviado com sucesso. Entraremos em contacto em breve.',
      });
      setQuoteForm(initialQuoteForm);
    } catch (err) {
      console.error('Quote Web3Forms error:', err);
      setQuoteStatus({
        type: 'error',
        message: 'Não foi possível enviar o pedido. Tente novamente ou ligue para +258 84 319 4150.',
      });
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${maputoBg})`, minHeight: '100vh', display: 'flex', alignItems: 'center' }}
    >
      <div className="hero-overlay"></div>

      {/* 1. Adjusted Top Padding */}
      <div className="container hero-content text-white w-100" style={{ paddingTop: '150px', paddingBottom: '40px' }}>
        <div className="row align-items-center">
          <div className="col-lg-7 mb-4 mb-lg-0">
            {/* 2. Scaled down the Pill */}
            <div
              className="d-inline-block border border-white rounded-pill px-3 py-1 mb-3 d-flex align-items-center"
              style={{ width: 'fit-content' }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                className="bi bi-airplane me-2"
                viewBox="0 0 16 16"
              >
                <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599" />
              </svg>
              <span className="small fw-medium">Bem-vindo à Camy Travel</span>
            </div>

            {/* 3. Compressed Title & Paragraph */}
            <h1 className="display-4 fw-bold mb-3">
              Descubra o Mundo
              <br />
              com a Camy Travel
            </h1>
            <p className="lead mb-4 fs-5">
              Planeamos a sua viagem de sonho ao pormenor. Descubra destinos únicos com total conforto, segurança e
              assistência.
            </p>

            {/* 4. Scaled down Contact Block */}
            <div className="d-flex align-items-center mb-4">
              <a
                href="#pacotes"
                className="btn custom-btn-hover rounded-pill px-4 py-2 text-white fw-semibold me-4 text-decoration-none"
              >
                Explorar Destinos &rarr;
              </a>
              <div className="d-flex align-items-center">
                <div
                  className="bg-white rounded-circle d-flex justify-content-center align-items-center me-3 shadow"
                  style={{ width: '45px', height: '45px' }}
                >
                  <img src={phoneIcon} alt="Phone" style={{ width: '22px' }} />
                </div>
                <div>
                  <div className="fw-normal small">Fale Connosco</div>
                  <div className="fw-medium">+258 84 319 4150</div>
                </div>
              </div>
            </div>

            {/* 5. Compacted Glass Form with Contact & Email */}
            <form className="glass-form mt-3" onSubmit={handleQuoteSubmit}>
              <h5 className="mb-3 fw-bold">Solicite o seu Orçamento</h5>

              {/* Honeypot field for basic spam protection */}
              <input type="checkbox" name="botcheck" className="d-none" tabIndex="-1" autoComplete="off" />

              {/* Row 1: Personal & Callback Details */}
              <div className="row g-2 mb-2">
                <div className="col-md-4">
                  <label className="form-label small fw-semibold mb-1">Nome</label>
                  <input
                    type="text"
                    name="nome"
                    value={quoteForm.nome}
                    onChange={handleQuoteChange}
                    required
                    className="form-control form-control-sm py-2"
                    style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold mb-1">Contacto</label>
                  <input
                    type="tel"
                    name="contacto"
                    value={quoteForm.contacto}
                    onChange={handleQuoteChange}
                    required
                    className="form-control form-control-sm py-2"
                    style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={quoteForm.email}
                    onChange={handleQuoteChange}
                    required
                    className="form-control form-control-sm py-2"
                    style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }}
                  />
                </div>
              </div>

              {/* Row 2: Trip Details */}
              <div className="row g-2 mb-3">
                <div className="col-md-4">
                  <label className="form-label small fw-semibold mb-1">Destino</label>
                  <input
                    type="text"
                    name="destino"
                    value={quoteForm.destino}
                    onChange={handleQuoteChange}
                    required
                    className="form-control form-control-sm py-2"
                    style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold mb-1">Viagem</label>
                  <input
                    type="date"
                    name="viagem"
                    value={quoteForm.viagem}
                    onChange={handleQuoteChange}
                    required
                    className="form-control form-control-sm py-2"
                    style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold mb-1">Regresso</label>
                  <input
                    type="date"
                    name="regresso"
                    value={quoteForm.regresso}
                    onChange={handleQuoteChange}
                    required
                    className="form-control form-control-sm py-2"
                    style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }}
                  />
                </div>
              </div>

              {quoteStatus.message && (
                <div
                  role="alert"
                  className={`small mb-2 px-3 py-2 rounded-3 ${
                    quoteStatus.type === 'success' ? 'bg-success bg-opacity-75 text-white' : 'bg-danger bg-opacity-75 text-white'
                  }`}
                >
                  {quoteStatus.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmittingQuote}
                className="btn custom-btn-hover w-100 text-white fw-medium py-2 rounded-3"
              >
                {isSubmittingQuote ? 'A enviar...' : 'Pedir Cotação'}
              </button>
            </form>
          </div>

          <div className="col-lg-5 mt-4 mt-lg-0">
            <div
              id="heroCarousel"
              className="carousel slide carousel-fade"
              data-bs-ride="carousel"
              data-bs-interval="3000"
            >
              <div className="carousel-inner shadow-lg rounded-4">
                {flyers && flyers.length > 0 ? (
                  flyers.map((flyer, index) => (
                    <div key={flyer._id || index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                      {flyer.image && (
                        <img
                          src={urlFor(flyer.image).url()}
                          className="d-block w-100 carousel-img custom-height-override"
                          alt={flyer.title || `Promo Flyer ${index + 1}`}
                        />
                      )}
                    </div>
                  ))
                ) : (
                  <>
                    <div className="carousel-item active">
                      <img src={pack1} className="d-block w-100 carousel-img custom-height-override" alt="Pacote 1" />
                    </div>
                    <div className="carousel-item">
                      <img src={pack2} className="d-block w-100 carousel-img custom-height-override" alt="Pacote 2" />
                    </div>
                    <div className="carousel-item">
                      <img src={pack3} className="d-block w-100 carousel-img custom-height-override" alt="Pacote 3" />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .custom-btn-hover {
          background-color: #00A88F;
          transition: all 0.3s ease;
        }
        .custom-btn-hover:hover {
          background-color: #004343 !important;
          transform: translateY(-2px);
        }

        /* 6. Adjusted Carousel Height to match taller form */
        @media (min-width: 992px) {
          .custom-height-override {
            height: 680px !important;
            object-fit: cover;
          }
        }
      `}</style>
    </section>
  );
}