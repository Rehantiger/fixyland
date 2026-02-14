import { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getHotels, createAppointment } from '../services/api';
import Loading from '../components/Loading';

export default function BookingPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    checkInDate: '',
    checkOutDate: '',
    roomType: '',
    hotelType: '',
    specialRequests: '',
    image: null,
  });

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const response = await getHotels();
      setHotels(response.data || []);
      setLoading(false);
    } catch (err) {
      toast.error('Failed to load hotels');
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file,
      }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || 
        !formData.phone.trim() || !formData.checkInDate || !formData.checkOutDate || 
        !formData.roomType || !formData.hotelType) {
      toast.error('Please fill in all required fields');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return false;
    }

    const checkInDate = new Date(formData.checkInDate);
    const checkOutDate = new Date(formData.checkOutDate);
    if (checkOutDate <= checkInDate) {
      toast.error('Check-out date must be after check-in date');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setSubmitting(true);
      await createAppointment(formData);
      toast.success('Appointment booked successfully! We will contact you soon.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        checkInDate: '',
        checkOutDate: '',
        roomType: '',
        hotelType: '',
        specialRequests: '',
        image: null,
      });
      setImagePreview(null);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to create appointment. Please try again.';
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <section className="relative h-72 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&h=500&fit=crop)',
          backgroundPosition: 'center 40%',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-45"></div>
        <div className="absolute inset-0 flex flex-col justify-center items-start">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-6xl font-bold text-white">Booking</h1>
            <div className="flex items-center gap-2 mt-6 text-white text-sm">
              <a href="/" className="hover:opacity-80 transition">Home</a>
              <span className="text-xl">›</span>
              <span>Booking</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f6f5] py-16 font-sans">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="bg-[#e8f3f0] text-[#14926d] text-[10px] font-bold px-3 py-1 rounded uppercase tracking-widest">
              Stay With Us
            </span>
            <h2 className="text-4xl font-extrabold text-[#1a1a1a] mt-4">
              Make An Appointment
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 text-xs font-medium mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Ex. John"
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm focus:ring-2 focus:ring-[#14926d] outline-none transition-all placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs font-medium mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Ex. Doe"
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm focus:ring-2 focus:ring-[#14926d] outline-none transition-all placeholder-gray-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 text-xs font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Ex. john@domain.com"
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm focus:ring-2 focus:ring-[#14926d] outline-none transition-all placeholder-gray-400"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs font-medium mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ex. (+1) 987 654 3210"
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm focus:ring-2 focus:ring-[#14926d] outline-none transition-all placeholder-gray-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 text-xs font-medium mb-2">Hotel Type *</label>
                    <select
                      name="hotelType"
                      value={formData.hotelType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm text-gray-500 outline-none appearance-none cursor-pointer focus:ring-2 focus:ring-[#14926d]"
                    >
                      <option value="">Select Hotel Type</option>
                      {hotels.map((hotel) => (
                        <option key={hotel._id} value={hotel.name}>{hotel.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs font-medium mb-2">Room Type *</label>
                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm text-gray-500 outline-none appearance-none cursor-pointer focus:ring-2 focus:ring-[#14926d]"
                    >
                      <option value="">Select Room Type</option>
                      <option value="Deluxe">Deluxe</option>
                      <option value="Standard">Standard</option>
                      <option value="Suite">Suite</option>
                      <option value="Family">Family</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 text-xs font-medium mb-2">Check In *</label>
                    <input
                      type="date"
                      name="checkInDate"
                      value={formData.checkInDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm text-gray-400 outline-none focus:ring-2 focus:ring-[#14926d]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs font-medium mb-2">Check Out *</label>
                    <input
                      type="date"
                      name="checkOutDate"
                      value={formData.checkOutDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm text-gray-400 outline-none focus:ring-2 focus:ring-[#14926d]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-500 text-xs font-medium mb-2">Special Requests</label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    placeholder="Any special requests? (Optional)"
                    rows="4"
                    className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm focus:ring-2 focus:ring-[#14926d] outline-none transition-all resize-none placeholder-gray-400"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-gray-500 text-xs font-medium mb-2">Upload Photo (Optional)</label>
                  <div className="relative">
                    <input
                      type="file"
                      name="image"
                      onChange={handleImageChange}
                      accept="image/*"
                      className="w-full px-4 py-3 bg-[#f0f4f2] border-none rounded-md text-sm text-gray-500 outline-none focus:ring-2 focus:ring-[#14926d] file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#14926d] file:text-white hover:file:bg-[#0f7a5b]"
                    />
                  </div>
                  {imagePreview && (
                    <div className="mt-4">
                      <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-lg" />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-[#14926d] hover:bg-[#0f7a5b] disabled:bg-gray-400 text-white font-bold text-xs rounded shadow-md transition-all uppercase tracking-wider w-full"
                >
                  {submitting ? 'Booking...' : 'Book Appointment'} {!submitting && <span className="text-lg">↗</span>}
                </button>
              </form>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-[#14926d] text-white p-8 rounded-2xl relative overflow-hidden text-center shadow-xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                
                <div className="relative z-10">
                   <img
                    src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=350&fit=crop"
                    alt="Room"
                    className="w-full h-48 object-cover rounded-xl shadow-lg"
                  />
                  <div className="absolute inset-0 bg-yellow-400/20 rounded-xl"></div>

                  <h3 className="text-3xl font-black mb-4 tracking-tight mt-4">(+1) 987 654 3210</h3>
                  
                  <div className="space-y-1 mb-8">
                    <p className="text-xs font-medium text-emerald-100">Mon-Fri: 7:00 am - 9:00 pm</p>
                    <p className="text-xs font-medium text-emerald-100">24/7 Service Available</p>
                  </div>

                  <button className="w-full bg-[#eec56c] hover:bg-[#dbb359] text-gray-900 font-bold py-3 px-4 rounded-md transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-lg">
                    Call Us Now <span className="text-lg">↗</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#14926d] py-24 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="bg-white text-[#14926d] text-[11px] font-bold px-4 py-1.5 rounded uppercase tracking-[0.15em] inline-block mb-4 shadow-sm">
              Our Best Rooms
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Luxury Rooms and Resort
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loading />
            </div>
          ) : hotels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {hotels.map((hotel) => (
                <div 
                  key={hotel._id} 
                  className="bg-white text-gray-900 rounded-[1.5rem] overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={hotel.image || 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop'}
                      alt={hotel.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-6 left-6 bg-[#14926d]/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-md font-bold text-xs">
                      ${hotel.price} / Night
                    </div>
                  </div>

                  <div className="p-9">
                    <h3 className="text-2xl font-bold mb-4 text-[#1a1a1a]">{hotel.name}</h3>
                    
                    <div className="flex items-center gap-5 mb-5 text-[13px] text-gray-500 font-medium">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#14926d] text-lg">👥</span>
                        <span>{hotel.guests || 2} Guests</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#14926d] text-lg">🛏️</span>
                        <span>{hotel.beds || 2} Beds</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#14926d] text-lg">🚿</span>
                        <span>{hotel.baths || 1} Bath</span>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-8 leading-relaxed line-clamp-2">
                      {hotel.description || "Premium hotel amenities and world-class service"}
                    </p>

                    <button className="bg-[#14926d] hover:bg-[#0f7a5b] text-white font-bold text-[11px] py-3.5 px-7 rounded-lg transition duration-200 flex items-center justify-center gap-2 shadow-md uppercase tracking-wider w-[50%]">
                      Read More
                      <span className="text-base">↗</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-2xl font-semibold text-white opacity-80">No rooms available at the moment</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}