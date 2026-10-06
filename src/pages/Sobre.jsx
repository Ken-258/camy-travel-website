import React from 'react';
import Navbar from '../components/Navbar';
import SobreNosHero from '../components/SobreNosHero';
import SobrenoseStory from '../components/SobrenoseStory';
import SobrenoseMissionVision from '../components/SobrenoseMissionVision';
import SobrenoseValues from '../components/SobrenoseValues';
import Sobrenosequipa from '../components/Sobrenosequipa';
import Footer from '../components/Footer';
import Partners from '../components/Partners';

export default function Sobre() {
  return (
    <>
      <Navbar />
      <SobreNosHero />
      <SobrenoseStory />
      <SobrenoseMissionVision />
      <SobrenoseValues />
      <Sobrenosequipa />
      <Partners/>
      <Footer />
    </>
  );
}