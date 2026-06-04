const testimonials = [
  {
    name: 'Sarah W.',
    quote: 'Excellent service and punctual drivers. The safari planning was flawless.'
  },
  {
    name: 'Brian M.',
    quote: 'Clean cars, fair rates, and very professional communication from start to finish.'
  },
  {
    name: 'Njeri K.',
    quote: 'Our airport transfer and coast trip were seamless. Highly recommended!'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section-alt">
      <div className="container fade-up">
        <h2 className="section-title">What Our Clients Say</h2>
        <div className="grid grid-3">
          {testimonials.map((item) => (
            <article key={item.name} className="card testimonial-card">
              <p>“{item.quote}”</p>
              <h3>{item.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
