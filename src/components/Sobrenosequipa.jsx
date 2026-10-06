import bgImage from '../assets/maputo-bg.jpg';

// Note: Adjust the filenames if they differ in your assets folder
import team1 from '../assets/team1.jpg';
import team2 from '../assets/team2.jpg';
import team3 from '../assets/team3.jpg';
import team4 from '../assets/team4.jpg';
import team5 from '../assets/team5.jpg';
import team6 from '../assets/team6.jpg';
import team7 from '../assets/team7.jpg';
import team8 from '../assets/team8.jpg';
import team9 from '../assets/team9.jpg';
import team10 from '../assets/team10.jpg';

// Your official solid airplane icon
const PlaneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-airplane me-2" viewBox="0 0 16 16">
    <path d="M6.428 1.151C6.708.591 7.213 0 8 0s1.292.592 1.572 1.151C9.861 1.73 10 2.431 10 3v3.691l5.17 2.585a1.5 1.5 0 0 1 .83 1.342V12a.5.5 0 0 1-.582.493l-5.507-.918-.375 2.253 1.318 1.318A.5.5 0 0 1 10.5 16h-5a.5.5 0 0 1-.354-.854l1.319-1.318-.376-2.253-5.507.918A.5.5 0 0 1 0 12v-1.382a1.5 1.5 0 0 1 .83-1.342L6 6.691V3c0-.568.14-1.271.428-1.849m.894.448C7.111 2.02 7 2.569 7 3v4a.5.5 0 0 1-.276.447l-5.448 2.724a.5.5 0 0 0-.276.447v.792l5.418-.903a.5.5 0 0 1 .575.41l.5 3a.5.5 0 0 1-.14.437L6.708 15h2.586l-.647-.646a.5.5 0 0 1-.14-.436l.5-3a.5.5 0 0 1 .576-.411L15 11.41v-.792a.5.5 0 0 0-.276-.447L9.276 7.447A.5.5 0 0 1 9 7V3c0-.432-.11-.979-.322-1.401C8.458 1.159 8.213 1 8 1s-.458.158-.678.599"/>
  </svg>
);

export default function Sobrenosequipa() {
  const teamData = [
    { name: "Camaria Dulá", role: "Fundadora & Diretora Geral", img: team1 },
    { name: "Mauro Gouveia", role: "Gestor Comercial", img: team2 },
    { name: "Shirley Julaia", role: "Coordenadora de Operações", img: team3 },
    { name: "João Antunes", role: "Assistente Administrativo", img: team4 },
    { name: "Luis Manguva", role: "Consultor de Viagens", img: team5 },
    { name: "Madalena Mazive", role: "Consultora de Viagens", img: team6 },
    { name: "Abílio Nhantumbo", role: "Financeiro", img: team7 },
    { name: "Anyka Antunes", role: "Assistente Administrativa", img: team8 },
    { name: "Adílio Gouveia", role: "Gestor de Marketing", img: team9 },
    { name: "António Manhagachaia", role: "Auxiliar de Escritório", img: team10 }
  ];

  return (
    <section className="position-relative" style={{ backgroundColor: '#F4F9F8' }}>
      
      <div 
        className="position-absolute top-0 start-0 w-100" 
        style={{ 
          height: '40%', 
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: 'rgba(30, 30, 30, 0.75)' }}></div>
      </div>

      <div className="container position-relative py-5" style={{ zIndex: 2 }}>
        
        {/* ROW 1: Airplane Pill on its own row */}
        <div className="row mb-3 pt-4">
          <div className="col-12 text-white">
            <div className="d-inline-flex align-items-center border border-white border-opacity-50 rounded-pill px-3 py-1 small text-uppercase fw-medium">
              <PlaneIcon />
              Nossa Equipa
            </div>
          </div>
        </div>

        {/* ROW 2: Title and Paragraph centered or balanced for grid view */}
        <div className="row align-items-center mb-5">
          <div className="col-lg-8 text-white mb-3 mb-lg-0">
            <h2 className="display-5 fw-bold mb-0">Conheça os Nossos Especialistas</h2>
          </div>
          <div className="col-lg-4 text-white">
            <p className="mb-0 opacity-75 lh-lg">
              Trabalhamos em conjunto com as melhores companhias aéreas e fornecedores globais para garantir que a sua experiência de viagem seja segura, confortável e inesquecível.
            </p>
          </div>
        </div>

        {/* GRID CONTAINER INSTEAD OF HORIZONTAL SCROLL */}
        <div className="row g-4 pb-4">
          {teamData.map((member, index) => (
            <div key={index} className="col-lg-3 col-md-4 col-sm-6">
              <div 
                className="card border-0 rounded-4 p-3 shadow-sm h-100 card-hover-zoom" 
                style={{ backgroundColor: '#ffffff', transition: 'all 0.3s ease' }}
              >
                <div className="position-relative">
                  <img 
                    src={member.img} 
                    alt={member.name}
                    className="w-100 rounded-4" 
                    style={{ height: '260px', objectFit: 'cover' }}
                  />
                </div>
                
                <div className="card-body text-center pt-4 pb-2 px-0 d-flex flex-column justify-content-between">
                  <h5 className="fw-bold mb-1" style={{ color: '#002B36' }}>{member.name}</h5>
                  <p className="text-muted small mb-0">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .card-hover-zoom:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.08) !important;
        }
      `}</style>
    </section>
  );
}