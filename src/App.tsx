import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Gallery } from './sections/Gallery';
import { Stats } from './sections/Stats';
import { Experience } from './sections/Experience';
import { Booking } from './sections/Booking';
import { CTA } from './sections/CTA';
import { Footer } from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-deep-black">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Stats />
        <Experience />
        <Booking />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
