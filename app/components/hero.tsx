import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <Image
        src="https://images.unsplash.com/photo-1611348586804-61bf6c080437?auto=format&fit=crop&w=1800&q=80"
        alt="Safari in Kenya"
        fill
        priority
        className="hero-image"
      />
      <div className="overlay" />
      <div className="container hero-content fade-up">
        <h1 className="hero-title">Explore Kenya in Comfort & Style</h1>
        <p className="hero-subtitle">
          Premium tours, airport transfers, and executive car hire tailored for your journey.
        </p>
        <a href="#contact" className="btn-primary">
          Book Your Trip
        </a>
      </div>
    </section>
  );
}
