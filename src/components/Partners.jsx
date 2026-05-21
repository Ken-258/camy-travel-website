// Your official solid airplane icon
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function Partners() {
  // Placeholder array for your partner logos
  const partners = [
    "LAM Moçambique",
    "TAP Portugal",
    "Qatar Airways",
    "Emirates",
    "Ethiopian Airlines",
    "South African Airways"
  ];

  // We duplicate the array so the CSS animation can loop infinitely without a blank gap
  const infinitePartners = [...partners, ...partners];

  return (
    <section className="py-5" style={{ backgroundColor: '#F4F9F8' }}>
      <div className="container py-5">
        <div className="row align-items-center">
          
          {/* Left Column: Text Content */}
          <div className="col-lg-4 mb-4 mb-lg-0">
            <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-4 small text-uppercase fw-medium">
              <PlaneIcon />
              Parceiros
            </div>
            <h2 className="display-6 fw-bold mb-4" style={{ color: '#002B36' }}>
              Nossos Parceiros
            </h2>
            <p className="text-muted small lh-lg mb-0 pe-lg-4">
              Trabalhamos em conjunto com as melhores companhias aéreas e fornecedores globais para garantir que a sua experiência de viagem seja segura, confortável e inesquecível do início ao fim.
            </p>
          </div>

          {/* Right Column: Marquee Carousel */}
          {/* border-start creates that faint vertical line from your mockup on large screens */}
          <div className="col-lg-8 border-start border-secondary border-opacity-25 ps-lg-5 overflow-hidden">
            <div className="marquee-container py-4">
              <div className="marquee-track">
                {infinitePartners.map((partner, index) => (
                  <div key={index} className="marquee-item">
                    {/* Replace this <h2> with an <img src={...} /> when you have your actual logos */}
                    <h4 className="fw-bold m-0" style={{ fontFamily: 'serif', whiteSpace: 'nowrap' }}>
                      {partner}
                    </h4>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}