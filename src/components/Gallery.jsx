import { useState, useEffect } from 'react';
import { client, urlFor } from '../client'; 

const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

const GalleryCard = ({ imgDoc, height, onMouseEnter, onMouseLeave }) => {
  // Update: imgDoc is now the direct image object from the array
  const imageUrl = imgDoc ? urlFor(imgDoc).url() : '';

  return (
    <div 
      className="card gallery-item border-0 rounded-4 overflow-hidden position-relative w-100 mb-4 shadow-sm gallery-hover-effect" 
      style={{ height: height, cursor: 'pointer', backgroundColor: '#e9ecef' }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {imageUrl && (
        <img 
          src={imageUrl} 
          alt="Galeria de Viagens" 
          className="w-100 h-100 fade-in-image" 
          style={{ objectFit: 'cover' }} 
        />
      )}
    </div>
  );
};

export default function Gallery() {
  const [imagesPool, setImagesPool] = useState([]);
  const [displayImages, setDisplayImages] = useState(new Array(6).fill(null));
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    // Update: Query the new 'gallery' schema type
    const query = '*[_type == "gallery"]';
    
    client.fetch(query).then((data) => {
      // Update: Target the 'images' array inside the first gallery document
      if (data && data.length > 0 && data[0].images) {
        const pool = data[0].images;
        setImagesPool(pool);
        
        const initialDisplay = Array.from({ length: 6 }, (_, i) => pool[i % pool.length]);
        setDisplayImages(initialDisplay);
      }
    });
  }, []);

  useEffect(() => {
    if (imagesPool.length <= 6) return;

    const interval = setInterval(() => {
      setDisplayImages((prev) => {
        const newDisplay = [...prev];
        const slotToChange = Math.floor(Math.random() * 6);
        const randomPoolIndex = Math.floor(Math.random() * imagesPool.length);
        
        if (slotToChange !== hoveredIndex) {
          newDisplay[slotToChange] = imagesPool[randomPoolIndex];
        }
        
        return newDisplay;
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [imagesPool, hoveredIndex]);

  return (
    <section className="py-5 bg-white">
      <div className="container py-5">
        
        <div className="row mb-3">
          <div className="col-12 text-dark">
            <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 small text-uppercase fw-medium">
              <PlaneIcon />
              Galeria
            </div>
          </div>
        </div>

        <div className="row align-items-start mb-5">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="display-5 fw-bold text-dark mb-0">Veja as Nossas Galerias Mais Populares</h2>
          </div>
          
          <div className="col-lg-6 d-flex flex-column align-items-lg-end text-lg-end">
            <p className="text-muted mb-4 lh-lg fs-6">
              Inspire-se para a sua próxima aventura navegando pelas experiências e destinos favoritos dos nossos viajantes.
            </p>
            <button className="btn custom-btn-hover rounded-pill px-4 py-2 text-white fw-medium shadow-sm d-inline-flex align-items-center gap-2 mt-auto" style={{ backgroundColor: '#004343' }}>
              Ver Mais Fotos 
              <span className="d-inline-flex bg-white text-dark rounded-circle justify-content-center align-items-center" style={{ width: '24px', height: '24px' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                </svg>
              </span>
            </button>
          </div>
        </div>

        <div className="row">
          
          <div className="col-md-6 col-lg-3">
            <GalleryCard 
              imgDoc={displayImages[0]} 
              height="350px" 
              onMouseEnter={() => setHoveredIndex(0)} 
              onMouseLeave={() => setHoveredIndex(null)} 
            />
            <GalleryCard 
              imgDoc={displayImages[1]} 
              height="350px" 
              onMouseEnter={() => setHoveredIndex(1)} 
              onMouseLeave={() => setHoveredIndex(null)} 
            />
          </div>

          <div className="col-md-6 col-lg-3">
            <GalleryCard 
              imgDoc={displayImages[2]} 
              height="724px" 
              onMouseEnter={() => setHoveredIndex(2)} 
              onMouseLeave={() => setHoveredIndex(null)} 
            />
          </div>

          <div className="col-md-6 col-lg-3">
            <GalleryCard 
              imgDoc={displayImages[3]} 
              height="350px" 
              onMouseEnter={() => setHoveredIndex(3)} 
              onMouseLeave={() => setHoveredIndex(null)} 
            />
            <GalleryCard 
              imgDoc={displayImages[4]} 
              height="350px" 
              onMouseEnter={() => setHoveredIndex(4)} 
              onMouseLeave={() => setHoveredIndex(null)} 
            />
          </div>

          <div className="col-md-6 col-lg-3">
            <GalleryCard 
              imgDoc={displayImages[5]} 
              height="724px" 
              onMouseEnter={() => setHoveredIndex(5)} 
              onMouseLeave={() => setHoveredIndex(null)} 
            />
          </div>

        </div>

      </div>

      <style>{`
        .custom-btn-hover {
          transition: all 0.3s ease;
        }
        .custom-btn-hover:hover {
          background-color: #00A88F !important;
          transform: translateY(-2px);
        }

        .gallery-hover-effect {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .gallery-hover-effect:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.15) !important;
          z-index: 10;
        }

        .fade-in-image {
          animation: fadeIn 0.8s ease-in-out;
        }
        
        @keyframes fadeIn {
          from { opacity: 0.6; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  );
}