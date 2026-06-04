const services = ['Airport transfers', 'Corporate travel', 'Safari packages', 'Wedding transport', 'Road trips', 'Custom itineraries'];

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="container fade-up">
        <h2 className="section-title">Our Services</h2>
        <div className="grid grid-3">
          {services.map((service) => (
            <article key={service} className="card">
              <h3>{service}</h3>
              <p>Reliable, professional, and available throughout Kenya.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
