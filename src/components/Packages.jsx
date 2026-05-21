import dest1 from '../assets/dest1.jpg'; 
import dest2 from '../assets/dest2.jpg';
import dest3 from '../assets/dest3.jpg';
import dest4 from '../assets/dest4.jpg';
import dest5 from '../assets/dest5.jpg';
import dest6 from '../assets/dest6.jpg';
import dest7 from '../assets/dest7.jpg';
import dest8 from '../assets/dest8.jpg';

// Your official solid airplane icon
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function Packages() {
  const packages = [
    { title: "Dubai", desc: "Pacote de Férias no Dubai", price: "180.00", oldPrice: "200.00", discount: "10%", rating: "5.00 (325)", duration: "8 Noites - 9 Dias", img: dest1 },
    { title: "Tailândia", desc: "Tour de Aventura na Tailândia", price: "290.00", oldPrice: "300.00", discount: "12%", rating: "5.00 (325)", duration: "3 Noites - 4 Dias", img: dest2 },
    { title: "Canadá", desc: "Cascatas do Canadá", price: "100.00", oldPrice: "200.00", discount: "15%", rating: "5.00 (325)", duration: "5 Noites - 6 Dias", img: dest3 },
    { title: "Índia", desc: "Taj Mahal na Índia", price: "200.00", oldPrice: "300.00", discount: "10%", rating: "5.00 (325)", duration: "6 Noites - 7 Dias", img: dest4 },
    { title: "Maldivas", desc: "Escapadinha de Luxo nas Maldivas", price: "180.00", oldPrice: "200.00", discount: "10%", rating: "5.00 (325)", duration: "8 Noites - 9 Dias", img: dest5 },
    { title: "Nepal", desc: "Descoberta da Natureza no Nepal", price: "180.00", oldPrice: "200.00", discount: "12%", rating: "5.00 (325)", duration: "8 Noites - 9 Dias", img: dest6 },
    { title: "Colômbia", desc: "Tour Histórico Triângulo Dourado", price: "180.00", oldPrice: "200.00", discount: "15%", rating: "5.00 (325)", duration: "8 Noites - 9 Dias", img: dest7 },
    { title: "Grécia", desc: "Descubra os Lugares Históricos", price: "180.00", oldPrice: "200.00", discount: "10%", rating: "5.00 (325)", duration: "8 Noites - 9 Dias", img: dest8 },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: '#F4F9F8' }}>
      <div className="container py-4">
        
        {/* Header Section */}
        <div className="row align-items-end mb-5">
          <div className="col-lg-6">
            <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-3 bg-transparent">
              <PlaneIcon />
              Pacotes
            </div>
            <h2 className="display-5 fw-bold text-dark mb-0">Roteiros em Destaque</h2>
          </div>
          <div className="col-lg-6 d-flex flex-column align-items-lg-end mt-4 mt-lg-0 text-end">
             <p className="text-muted mb-4 small w-75 ms-auto lh-lg text-end">
              Os destinos mais desejados e as experiências mais completas, reunidos numa selecção exclusiva de pacotes feitos a pensar em si.
            </p>
            <button className="btn rounded-pill px-4 py-2 text-white fw-medium shadow-sm" style={{ backgroundColor: '#00A88F' }}>
              Ver todos os Pacotes &rarr;
            </button>
          </div>
        </div>

        {/* Grid Section */}
        <div className="row g-4">
          {packages.map((pkg, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-3">
              <div 
                className="card package-card border-0 rounded-4 overflow-hidden position-relative h-100 shadow-sm" 
                style={{ 
                  backgroundImage: `url(${pkg.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  minHeight: '420px',
                  cursor: 'pointer'
                }}
              >
                {/* Dark Gradient Overlay */}
                <div 
                  className="position-absolute top-0 start-0 w-100 h-100" 
                  style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0) 20%, rgba(0,0,0,0.85) 100%)' }}
                ></div>

                {/* Discount Badge */}
                <div className="position-absolute top-0 start-0 m-3">
                  <span className="badge bg-dark bg-opacity-75 text-white px-2 py-1 fw-medium border border-secondary border-opacity-50">
                    {pkg.discount} OFF
                  </span>
                </div>

                {/* Content Overlay */}
                <div className="position-absolute bottom-0 start-0 w-100 p-3 text-white d-flex flex-column h-100 justify-content-end">
                  <h4 className="fw-bold mb-1">{pkg.title}</h4>
                  <p className="small mb-3 text-white-50">{pkg.desc}</p>
                  
                  {/* Pricing Row */}
                  <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom border-secondary border-opacity-50">
                    <div className="small">Desde <span className="fw-bold">{pkg.price} MZN</span></div>
                    <div className="small text-decoration-line-through text-white-50">{pkg.oldPrice} MZN</div>
                  </div>
                  
                  {/* Meta Row */}
                  <div className="d-flex justify-content-between align-items-center small text-white-50">
                    <div>
                       <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" className="me-1 mb-1" viewBox="0 0 16 16">
                        <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
                      </svg>
                      {pkg.rating}
                    </div>
                    <div>
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" className="me-1 mb-1" viewBox="0 0 16 16">
                        <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
                        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
                      </svg>
                      {pkg.duration}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}