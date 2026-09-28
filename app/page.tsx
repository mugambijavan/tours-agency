'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/app/components/navbar';
import Hero from '@/app/components/hero';
import About from '@/app/components/about';
import Services from '@/app/components/services';
import CarHire from '@/app/components/car-hire';
import Destinations from '@/app/components/destinations';
import HowItWorks from '@/app/components/how-it-works';
import Testimonials from '@/app/components/testimonials';
import Contact from '@/app/components/contact';
import Footer from '@/app/components/footer';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    gsap.from('.hero-title', { opacity: 0, y: 28, duration: 0.8 });
    gsap.from('.hero-subtitle', { opacity: 0, y: 22, duration: 0.8, delay: 0.2 });

    gsap.utils.toArray('.section-title').forEach((title) => {
      gsap.from(title as Element, {
        opacity: 0,
        y: 26,
        duration: 0.7,
        scrollTrigger: {
          trigger: title as Element,
          start: 'top 85%'
        }
      });
    });

    const targets = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <CarHire />
        <Destinations />
        <HowItWorks />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
