import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import Projecs from '../components/Projects';
import Skills from '../components/Skills';

function Home() {
  return (
    <div className="bg-gradient-to-br from-purple-600 to-black">
      <Navbar />
      <Hero />
      <About />
      <Projecs />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;
