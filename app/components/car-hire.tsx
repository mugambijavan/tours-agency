import Image from 'next/image';

interface Car {
  name: string;
  seats: string;
  image: string;
}

const cars: Car[] = [
  { name: 'Toyota Premio', seats: '4 seats', image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Nissan X-Trail', seats: '5 seats', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Toyota Prado', seats: '7 seats', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Toyota Hiace', seats: '14 seats', image: 'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Mercedes C-Class', seats: '4 seats', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80' },
  { name: 'Land Cruiser V8', seats: '7 seats', image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80' }
];

export default function CarHire() {
  return (
    <section id="car-hire" className="section container fade-up">
      <h2 className="section-title">Car Hire Fleet</h2>
      <div className="grid grid-3">
        {cars.map((car) => (
          <article key={car.name} className="card car-card">
            <div className="car-image-wrap">
              <Image src={car.image} alt={car.name} fill className="car-image" sizes="(max-width: 900px) 100vw, 33vw" />
            </div>
            <h3>{car.name}</h3>
            <p>{car.seats}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
