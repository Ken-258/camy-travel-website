import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Packages from '../components/Packages';
import Services from '../components/Services';
import WhyUs from '../components/WhyUs';
import Partners from '../components/Partners';
import Team from '../components/Team';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Packages />
      <Services />
      <WhyUs />
      <Partners />
      <Team />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}