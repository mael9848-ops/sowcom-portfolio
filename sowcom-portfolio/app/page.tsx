'use client';

import Header from '@/components/Header';
import HeroAnimated from '@/components/HeroAnimated';
import About from '@/components/About';
import ServicesAnimated from '@/components/ServicesAnimated';
import PortfolioAnimated from '@/components/PortfolioAnimated';
import Process from '@/components/Process';
import Models from '@/components/Models';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-dark">
      <Header />
      <HeroAnimated />
      <About />
      <ServicesAnimated />
      <PortfolioAnimated />
      <Process />
      <Models />
      <Contact />
      <Footer />
    </main>
  );
}
