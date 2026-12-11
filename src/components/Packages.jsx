import { useState, useEffect } from 'react';
import { client, urlFor } from '../client'; 

// Scaled down airplane icon (18x18) to match the Hero and About sections
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function Packages() {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    const query = '*[_type == "travelPackage"]';
    
    client.fetch(query).then((data) => {
      setPackages(data);
    });
  }, []);

  return (
    <section id="pacotes" className="py-5" style={{ backgroundColor: '#F4F9F8' }}>
      <div className="container py-4">
   
        
        {/* Header Section */}
        <div className="row mb-5">
          {/* 1. Airplane pill isolated on its own line */}
          <div className="col-12 mb-3">
            <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 bg-transparent">
              <PlaneIcon />
              <span className="small fw-medium">Pacotes</span>
            </div>
          </div>
          
          {/* 2. Top-aligned Title */}
          <div className="col-lg-6">
            <h2 className="display-5 fw-bold text-dark mb-0">Roteiros em Destaque</h2>
          </div>

          {/* 3. Top-aligned Text and Button Container */}
          <div className="col-lg-6 d-flex flex-column align-items-lg-end mt-4 mt-lg-0 text-end">
             {/* 4. Removed 'small', 'w-75', and 'lh-lg' to match About section p styling perfectly */}
             <p className="text-muted mb-4 text-end">
              Cada viajante tem um ritmo. Nós criamos o roteiro certo.

Combine destinos, ajuste datas e viva experiências pensadas ao detalhe para si ou para o seu grupo. Fale connosco e dê o primeiro passo para a sua próxima aventura.
            </p>
            <button className="btn custom-btn-hover rounded-pill px-4 py-2 text-white fw-medium shadow-sm">
              Crie o seu Roteiro &rarr;
            </button>
          </div>
        </div>

        {/* Grid Section */}
        <div className="row g-4">
          {packages.map((pkg, index) => {
            
            const oldPriceNum = Number(pkg.originalPrice);
            const currentPriceNum = Number(pkg.price);
            const hasDiscount = oldPriceNum > 0 && currentPriceNum > 0 && oldPriceNum > currentPriceNum;
            
            const calculatedDiscount = hasDiscount 
              ? Math.round(((oldPriceNum - currentPriceNum) / oldPriceNum) * 100)
              : 0;

            return (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <div 
                  className="card package-card border-0 rounded-4 overflow-hidden position-relative h-100 shadow-sm" 
                  style={{ 
                    backgroundImage: pkg.image ? `url(${urlFor(pkg.image).url()})` : 'none',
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

                  {/* Dynamic Discount Badge using calculated math */}
                  {hasDiscount && (
                    <div className="position-absolute top-0 start-0 m-3">
                      <span className="badge bg-dark bg-opacity-75 text-white px-2 py-1 fw-medium border border-secondary border-opacity-50">
                        {calculatedDiscount}% OFF
                      </span>
                    </div>
                  )}

                  {/* Content Overlay */}
                  <div className="position-absolute bottom-0 start-0 w-100 p-3 text-white d-flex flex-column h-100 justify-content-end">
                    <h5 className="fw-bold mb-1">{pkg.title}</h5>
                    <p className="small mb-3 text-white-50">{pkg.description}</p>
                    
                    {/* Pricing Row */}
                    <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom border-secondary border-opacity-50">
                      <div className="small">Desde <span className="fw-bold">{pkg.price} MZN</span></div>
                      
                      {/* Dynamic Old Price */}
                      {pkg.originalPrice && (
                        <div className="small text-decoration-line-through text-white-50">
                          {pkg.originalPrice} MZN
                        </div>
                      )}
                    </div>
                    
                    {/* Meta Row */}
                    <div className="d-flex justify-content-end align-items-center small text-white-50">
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
            );
          })}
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
      `}</style>
    </section>
  );
}