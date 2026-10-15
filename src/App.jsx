import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Home from './pages/Home';
import Services from './pages/Services';
import Sobre from './pages/Sobre'; // Imported the new Sobre page
import Contactenos from './pages/contactenos';

function App() {
  return (
    <Router>
      <>
        <SpeedInsights />
        
        {/* The Routes block acts as the traffic controller */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/sobre" element={<Sobre />} /> {/* Added the route for Sobre Nós */}
          <Route path="/contact" element={<Contactenos />} />
        </Routes>
      </>
    </Router>
  );
}

export default App;