import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen bg-cover bg-center flex items-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&h=900&fit=crop)',
          backgroundBlendMode: 'overlay',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h1 className="text-6xl font-bold mb-6">Welcome to Fixyland</h1>
          <p className="text-2xl mb-8">Experience Luxury and Comfort Like Never Before</p>
          <div className="flex gap-4">
            <Link to="/booking">
              <Button variant="primary">Book Now</Button>
            </Link>
            <Link to="/about">
              <Button variant="outline">Learn More</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-dark mb-12 text-center">Why Choose Fixyland?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-primary text-5xl font-bold mb-4">🏨</div>
            <h3 className="text-xl font-bold text-dark mb-4">Luxury Accommodations</h3>
            <p className="text-gray-600">Premium rooms and suites with world-class amenities</p>
          </div>
          <div className="text-center">
            <div className="text-primary text-5xl font-bold mb-4">👨‍💼</div>
            <h3 className="text-xl font-bold text-dark mb-4">Expert Staff</h3>
            <p className="text-gray-600">Professional team dedicated to your comfort</p>
          </div>
          <div className="text-center">
            <div className="text-primary text-5xl font-bold mb-4">💰</div>
            <h3 className="text-xl font-bold text-dark mb-4">Best Prices</h3>
            <p className="text-gray-600">Competitive rates without compromising quality</p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <img
              src="https://images.unsplash.com/photo-1519167758993-c8071db1d8e0?w=600&h=400&fit=crop"
              alt="Featured"
              className="w-full rounded-lg shadow-lg"
            />
            <div>
              <h2 className="text-4xl font-bold text-dark mb-6">Experience Excellence</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                At Fixyland, we believe that every guest deserves an exceptional experience. From our beautifully appointed rooms to our renowned hospitality, we ensure every moment of your stay is memorable.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our commitment to excellence extends beyond comfortable accommodations to include personalized service, world-class dining, and unforgettable experiences.
              </p>
              <Link to="/booking">
                <Button variant="primary">Reserve Today</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-dark mb-12 text-center">Featured Rooms</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <img
              src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop"
              alt="Deluxe"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-dark mb-2">Deluxe Rooms</h3>
              <p className="text-gray-600 mb-4">Spacious rooms with premium amenities and stunning views</p>
              <p className="text-3xl font-bold text-primary">$199</p>
            </div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&h=400&fit=crop"
              alt="Junior"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-dark mb-2">Junior Rooms</h3>
              <p className="text-gray-600 mb-4">Comfortable and cozy rooms perfect for business travelers</p>
              <p className="text-3xl font-bold text-primary">$129</p>
            </div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <img
              src="https://images.unsplash.com/photo-1519167758993-c8071db1d8e0?w=500&h=400&fit=crop"
              alt="Family"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-dark mb-2">Family Rooms</h3>
              <p className="text-gray-600 mb-4">Large rooms ideal for families with separate living areas</p>
              <p className="text-3xl font-bold text-primary">$249</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready for Your Perfect Stay?</h2>
          <p className="text-xl mb-8 opacity-90">Book your room today and start your unforgettable journey with us</p>
          <Link to="/booking">
            <Button variant="primary">Book Now</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
