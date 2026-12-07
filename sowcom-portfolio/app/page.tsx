'use client';

import Header from '@/components/Header';
import Hero3D from '@/components/Hero3D';
import About from '@/components/About';
import ServicesAnimated from '@/components/ServicesAnimated';
import PortfolioAnimated from '@/components/PortfolioAnimated';
import GeometricSection from '@/components/GeometricSection';
import Process from '@/components/Process';
import Models from '@/components/Models';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-dark">
      <Header />
      <Hero3D />
      <About />
      <ServicesAnimated />
      <PortfolioAnimated />
      <GeometricSection />
      <Process />
      <Models />
      <Contact />
      <Footer />
    </main>
  );
}
