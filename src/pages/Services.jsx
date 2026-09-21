import React from 'react';
import Navbar from '../components/Navbar';
import ServiceHero from '../components/servicehero'; // Ensure this matches your exact file name
import Footer from '../components/Footer';
import ServiceDetails from '../components/ServiceDetails';

export default function Services() {
  return (
   <>
     {/* Your transparent navigation bar */}
     <Navbar />
     
     {/* The new hero banner with the background image */}
     <ServiceHero />
     <ServiceDetails/>
     <Footer/>
   </>
  );
}