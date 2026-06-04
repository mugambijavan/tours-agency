const steps = ['Choose a service', 'Share your dates', 'Confirm booking', 'Enjoy your trip'];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section container fade-up">
      <h2 className="section-title">How It Works</h2>
      <div className="grid grid-4">
        {steps.map((step, index) => (
          <article className="card" key={step}>
            <span className="step-badge">{index + 1}</span>
            <h3>{step}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
