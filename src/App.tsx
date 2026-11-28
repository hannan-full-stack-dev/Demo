import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Courses } from '@/components/Courses';
import { Books } from '@/components/Books';
import { Testimonials } from '@/components/Testimonials';
import { Blog } from '@/components/Blog';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <Books />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
}
