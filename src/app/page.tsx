import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Programmes from '@/components/sections/Programmes';
import Leadership from '@/components/sections/Leadership';
import TestimonialsCTA from '@/components/sections/TestimonialsCTA';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Programmes />
      <Leadership />
      <TestimonialsCTA />
      <Footer />
    </main>
  );
}
