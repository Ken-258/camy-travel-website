import maputoBg from '../assets/maputo-bg.jpg';
import pack1 from '../assets/pack1.jpg';
import pack2 from '../assets/pack2.jpg';
import pack3 from '../assets/pack3.jpg';
import phoneIcon from '../assets/phone-icon.png';

export default function Hero() {
  return (
    <section className="hero-section" style={{ backgroundImage: `url(${maputoBg})` }}>
      <div className="hero-overlay"></div>
      <div className="container hero-content text-white pt-8 mt-8">
        <div className="row align-items-center">
          
          <div className="col-lg-7 mb-5 mb-lg-0">
            <div className="d-inline-block border border-white rounded-pill px-3 py-1 mb-3 d-flex align-items-center" style={{ width: 'fit-content' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849Z"/>
              </svg>
              Bem-vindo à Camy Travel
            </div>
            
            <h1 className="display-3 fw-bold mb-4">Descubra o Mundo<br/>com a Camy Travel</h1>
            <p className="lead mb-4">Planeamos a sua viagem de sonho ao pormenor. Descubra destinos únicos com total conforto, segurança e assistência.</p>
            
            <div className="d-flex align-items-center mb-5">
              <button className="btn rounded-pill px-4 py-2 text-white me-4" style={{ backgroundColor: '#00A88F' }}>
                Explorar Destinos &rarr;
              </button>
              <div className="d-flex align-items-center">
                <div className="bg-white rounded-circle d-flex justify-content-center align-items-center me-3 shadow" style={{ width: '55px', height: '55px' }}>
                  <img src={phoneIcon} alt="Phone" style={{ width: '30px' }} />
                </div>
                <div>
                  <div className="fw-bold fs-5">Fale Connosco</div>
                  <div className="fs-5">+258 84 319 4150</div>
                </div>
              </div>
            </div>

            <div className="glass-form mt-4">
              <h4 className="mb-4 fw-bold">Solicite o seu Orçamento</h4>
              <div className="row g-3 mb-4">
                <div className="col-md-4">
                  <label className="form-label small fw-semibold">Nome</label>
                  <input type="text" className="form-control py-2" style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }} />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold">Destino</label>
                  <input type="text" className="form-control py-2" style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }} />
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold">Data da Viagem</label>
                  <input type="date" className="form-control py-2" style={{ backgroundColor: 'rgba(255,255,255,0.8)', border: 'none' }} />
                </div>
              </div>
              <button className="btn w-100 text-white fw-bold py-2 rounded-3" style={{ backgroundColor: '#00A88F' }}>Pedir Cotação</button>
            </div>
          </div>

          <div className="col-lg-5 mt-5 mt-lg-0">
            <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="3000">
              <div className="carousel-inner shadow-lg rounded">
                <div className="carousel-item active">
                  <img src={pack1} className="d-block w-100 carousel-img" alt="Pacote 1" />
                </div>
                <div className="carousel-item">
                  <img src={pack2} className="d-block w-100 carousel-img" alt="Pacote 2" />
                </div>
                <div className="carousel-item">
                  <img src={pack3} className="d-block w-100 carousel-img" alt="Pacote 3" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}