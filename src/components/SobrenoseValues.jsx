const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function SobrenoseValues() {
  const valuesData = [
    { 
      title: 'Qualidade', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
          <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
        </svg>
      )
    },
    { 
      title: 'Profissionalismo', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-briefcase-fill" viewBox="0 0 16 16">
          <path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v1.384l7.614 2.03a1.5 1.5 0 0 0 .772 0L16 5.884V4.5A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5m5.764 7.09-8.238 2.2V13.5A1.5 1.5 0 0 0 5.5 15h5a1.5 1.5 0 0 0 1.5-1.5v-3.41l.264-.07z"/>
        </svg>
      )
    },
    { 
      title: 'Responsabilidade', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-shield-check-fill" viewBox="0 0 16 16">
          <path d="M5.338 1.59a61 61 0 0 1-2.833.858.95.95 0 0 0-.8.858c-.14 1.55.54 6.357 2.345 7.765 1.09.854 2.535 1.442 3.966 1.708.204.038.384-.132.384-.338V2.132a.332.332 0 0 0-.312-.332C7.362 1.722 6.34 1.637 5.338 1.59z"/>
        </svg>
      )
    },
    { 
      title: 'Integridade', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-gem" viewBox="0 0 16 16">
          <path d="M3.1.7a.5.5 0 0 1 .4-.2h9a.5.5 0 0 1 .4.2l2.976 3.974c.149.185.156.445.01.634L8.43 14.897a.5.5 0 0 1-.86 0L.114 5.308a.5.5 0 0 1 .01-.634zm.309.8L2.057 5H5.4l-.99-3.5zM12.6 1.5H10.6l-.99 3.5h3.343zM6.6 1.5h2.8l.6 3.5H6zM14.064 6H1.936L8 13.419z"/>
        </svg>
      )
    },
    { 
      title: 'Eficiência', 
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" className="bi bi-lightning-charge-fill" viewBox="0 0 16 16">
          <path d="M11.251.068a.5.5 0 0 1 .227.58L9.67 6.5H13a.5.5 0 0 1 .364.843l-8 8.5a.5.5 0 0 1-.842-.49L6.33 9.5H3a.5.5 0 0 1-.364-.843l8-8.5a.5.5 0 0 1 .615-.09z"/>
        </svg>
      )
    }
  ];

  return (
    <section className="py-5" style={{ backgroundColor: '#F4F9F8' }}>
      <div className="container py-5">
        
        {/* Left-Aligned Header Section */}
        <div className="mb-5">
          <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-3 bg-transparent" style={{ width: 'fit-content' }}>
            <PlaneIcon />
            <span className="small fw-medium">Princípios</span>
          </div>
          <h2 className="display-5 fw-bold text-dark mb-2">Os Nossos Valores</h2>
          <p className="text-muted small mb-0">
            Os pilares fundamentais que guiam a nossa conduta e o relacionamento diário com os nossos clientes.
          </p>
        </div>
        
        {/* Cards Row Aligned to the Left */}
        <div className="row g-4 justify-content-start">
          {valuesData.map((val, idx) => (
            <div className="col-lg-4 col-md-6" key={idx}>
              <div className="p-4 rounded-4 h-100 shadow-sm border border-light transition-card text-start bg-white d-flex flex-column align-items-start justify-content-center">
                <div 
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 shadow-sm"
                  style={{ width: '50px', height: '50px', backgroundColor: '#F4F9F8', color: '#00A88F' }}
                >
                  {val.icon}
                </div>
                <h4 className="fw-bold text-dark mb-0">{val.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .transition-card {
          transition: all 0.3s ease;
        }
        .transition-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.06) !important;
        }
      `}</style>
    </section>
  );
}