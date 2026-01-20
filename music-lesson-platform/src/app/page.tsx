import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Roadmap from './components/Roadmap';
import Architecture from './components/Architecture';
import Events from './components/Events';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        {/* <Roadmap /> */}
        {/* <Architecture /> */}
        <Events />
      </main>
      <Footer />
    </div>
  );
}