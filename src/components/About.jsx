import { useEffect, useState } from 'react';
import teamImg from '../assets/team.jpg';
import testimonialBg from '../assets/testimonial-bg.jpg';
import { Link } from 'react-router-dom';

// 1. Scaled down the airplane icon to 18x18 to match Hero
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function About() {
  const testimonials = [
    {
      text: "This is your Testimonial quote. Give your customers the stage to tell the world how great you are!",
      author: "Kenny"
    },
    {
      text: "Excelente atendimento! A equipe nos deu todo o suporte do início ao fim da nossa viagem para a Albânia.",
      author: "Ana Silva"
    },
    {
      text: "A melhor agência de viagens em Moçambique. Transparência total nos preços e pacotes incríveis.",
      author: "Carlos Tembe"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 4000); 
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-5 bg-white">
      <div className="container py-4">
        
        {/* ROW 1: Intro Text & Team Image */}
        <div className="row g-5 mb-5 align-items-center">
          <div className="col-lg-6">
            {/* 2. Scaled down pill text, padding, and width to match Hero */}
            <div className="d-inline-flex align-items-center border border-dark rounded-pill px-3 py-1 mb-3" style={{ width: 'fit-content' }}>
              <PlaneIcon />
              <span className="small fw-medium">Sobre Nós</span>
            </div>
            {/* 3. Reduced title size from display-3 to display-5 */}
            <h2 className="display-5 fw-bold mb-3" style={{ color: '#000000' }}>
              O Seu Parceiro de<br />Viagens de Confiança
            </h2>
            {/* 4. Removed 'lead fs-5' to compact paragraph */}
            <p className="text-muted mb-0">
              Desde 2015 a transformar viagens de turismo e negócios em experiências perfeitas. 
              Conte com a nossa certificação IATA/AVITUM e assistência 24/7 para viajar com total tranquilidade e conforto.
            </p>
          </div>
          
          <div className="col-lg-6">
            {/* 5. Reduced max-height of image from 450px to 380px */}
            <img src={teamImg} alt="Camy Travel Team" className="img-fluid rounded-4 shadow-sm w-100" style={{ objectFit: 'cover', maxHeight: '210px' }} />
          </div>
        </div>

        {/* ROW 2: Sunset/Testimonial & Cards/Button */}
        <div className="row g-4">
          
          {/* Left Column: Sunset Image */}
          <div className="col-lg-6 d-flex flex-column">
            {/* 6. Reduced bottom margin from 60px to 40px */}
            <div className="position-relative w-100 flex-grow-1" style={{ marginBottom: '40px' }}>
              {/* 7. Reduced minHeight from 350px to 280px */}
              <img src={testimonialBg} alt="Testimonial Background" className="w-100 h-100 rounded-3" style={{ objectFit: 'cover', minHeight: '130px' }} />
              
              <div 
                className="position-absolute start-50 translate-middle-x p-3 text-center text-white d-flex flex-column justify-content-center align-items-center"
                style={{ 
                  backgroundColor: 'rgba(51, 126, 116, 0.95)',
                  width: '85%',
                  bottom: '-40px', /* Shifted up slightly */
                  borderRadius: '10px',
                  height: '200px',
                }}
              >
                {/* 8. Reduced quote size from 4rem to 3rem */}
                <h1 className="fw-bold mb-1" style={{ fontSize: '3rem', lineHeight: '0.5', marginTop: '15px' }}>“</h1>
                <p className="fw-semibold mb-3 small px-2" style={{ minHeight: '40px' }}>
                  {testimonials[activeIndex].text}
                </p>
                <h6 className="fw-bold mb-0 text-capitalize small">{testimonials[activeIndex].author}</h6>
              </div>
            </div>
          </div>

          {/* Right Column: Cards & Button */}
          <div className="col-lg-6 d-flex flex-column">
            
            {/* 9. Reduced padding on cards from p-4 to p-3, mb-4 to mb-3 */}
            <div className="p-3 rounded-4 mb-3 text-center" style={{ backgroundColor: '#F4F9F8' }}>
              <div className="d-inline-flex align-items-center text-white px-3 py-1 rounded-3 fw-bold mb-2 small" style={{ backgroundColor: '#00A88F' }}>
                Nossa Missão
              </div>
              {/* Removed lh-lg and 'medium' to compact text */}
              <p className="text-muted mb-0 small">
                Oferecer soluções completas de viagens com máxima qualidade e preços competitivos. 
                Trabalhamos com parceiros credíveis para facultar um atendimento ágil, diferenciado e eficiente, 
                garantindo a tranquilidade que merece em cada etapa do seu trajeto.
              </p>
            </div>

            <div className="p-3 rounded-4 mb-3 text-center" style={{ backgroundColor: '#F4F9F8' }}>
              <div className="d-inline-flex align-items-center text-white px-3 py-1 rounded-3 fw-bold mb-2 small" style={{ backgroundColor: '#00A88F' }}>
                Nossa Visão
              </div>
              {/* Removed lh-lg to compact text */}
              <p className="text-muted mb-0 small">
                Ser a principal referência em serviços de viagem e pacotes turísticos em Moçambique. 
                Primamos pela excelência, profissionalismo e responsabilidade, com o objetivo de garantir 
                a total satisfação dos nossos clientes e contribuir para o desenvolvimento do nosso país.
              </p>
            </div>

            <div className="p-3 rounded-4 mb-3 text-center" style={{ backgroundColor: '#F4F9F8' }}>
              <div className="d-inline-flex align-items-center text-white px-3 py-1 rounded-3 fw-bold mb-2 small" style={{ backgroundColor: '#00A88F' }}>
                Nossos Valores
              </div>
              {/* Removed lh-lg to compact text */}
              <p className="text-muted mb-0 small">
                Pautamos a nossa actuação pela qualidade, integridade e responsabilidade, garantindo um atendimento marcado pelo profissionalismo e pela eficiência em cada viagem.
              </p>
            </div>

            <div className="mt-auto pt-2">
              {/* 10. Removed fs-5 from text, scaled button down to match Hero */}
              <p className="fw-normal text-dark mb-3 small">
                Com uma equipa de gestão com mais de 20 anos de experiência no sector, pautamos a nossa actuação pela integridade, eficiência e total dedicação a si.
              </p>
              <Link
  to="/sobre"
  className="btn custom-btn-hover rounded-pill px-4 py-2 text-white fw-medium shadow-sm d-inline-block text-decoration-none"
>
  Conhecer a Nossa História &rarr;
</Link>
            </div>

          </div>

        </div>
      </div>

      {/* Embedded CSS for the hover effect */}
      <style>{`
        .custom-btn-hover {
          background-color: #00A88F;
          border: none;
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