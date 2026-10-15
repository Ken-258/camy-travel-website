import React from 'react';
import Navbar from '../components/Navbar';
import ContactHero from '../components/contacthero';
import ContactContent from '../components/ContactContent';
import Footer from '../components/Footer';

export default function Contactenos() {
  return (
    <>
      <Navbar />
      <ContactHero />
      <ContactContent />
      <Footer />
    </>
  );
}