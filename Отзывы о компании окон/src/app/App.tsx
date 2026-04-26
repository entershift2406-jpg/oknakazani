import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Info } from './components/Info';
import { WindowTypes } from './components/WindowTypes';
import { Services } from './components/Services';
import { Prices } from './components/Prices';
import { Reviews } from './components/Reviews';
import { Photos } from './components/Photos';
import { FAQ } from './components/FAQ';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Info />
      <WindowTypes />
      <Services />
      <Prices />
      <Reviews />
      <Photos />
      <FAQ />
      <Contacts />
      <Footer />
    </div>
  );
}