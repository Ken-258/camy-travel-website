import React from 'react';
import Navbar from '../components/Navbar';
import SobreNosHero from '../components/SobreNosHero';
import SobreNosContent from '../components/SobreNosContent';
import Footer from '../components/Footer';

export default function Sobre() {
  return (
    <>
      <Navbar />
      <SobreNosHero />
      <SobreNosContent />
      <Footer />
    </>
  );
}