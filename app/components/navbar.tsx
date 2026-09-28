'use client';

import { useCallback, useEffect, useState } from 'react';

const links = [
  'home',
  'about',
  'services',
  'car-hire',
  'destinations',
  'how-it-works',
  'testimonials',
  'contact'
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState<string>('home');

  const scrollToSection = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 25);

      const current = links.findLast((id) => {
        const node = document.getElementById(id);
        return node ? window.scrollY >= node.offsetTop - 120 : false;
      });

      setActive(current ?? 'home');
    };

    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <button className="brand" onClick={() => scrollToSection('home')}>
          KIMMJ Tours
        </button>

        <button
          className="hamburger"
          aria-expanded={isOpen}
          aria-label="Toggle menu"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${isOpen ? 'open' : ''}`}>
          {links.map((link) => (
            <button
              key={link}
              className={active === link ? 'active' : ''}
              onClick={() => scrollToSection(link)}
            >
              {link.replace(/-/g, ' ')}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
