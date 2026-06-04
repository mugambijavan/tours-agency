import Image from 'next/image';

const places = [
  {
    name: 'Maasai Mara',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80',
    text: 'Witness the great migration and Kenya’s iconic wildlife.'
  },
  {
    name: 'Diani Beach',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    text: 'Relax on pristine white sands with turquoise waters.'
  },
  {
    name: 'Amboseli',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=80',
    text: 'Experience elephants and stunning views of Mount Kilimanjaro.'
  }
];

export default function Destinations() {
  return (
    <section id="destinations" className="section section-alt">
      <div className="container fade-up">
        <h2 className="section-title">Top Destinations</h2>
        <div className="grid grid-3">
          {places.map((place) => (
            <article key={place.name} className="card destination-card">
              <div className="destination-image-wrap">
                <Image src={place.image} alt={place.name} fill className="car-image" sizes="(max-width: 900px) 100vw, 33vw" />
              </div>
              <h3>{place.name}</h3>
              <p>{place.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
