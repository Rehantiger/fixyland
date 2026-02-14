import { useState, useEffect } from 'react';
import { getStaff } from '../services/api';
import StaffCard from '../components/StaffCard';
import Loading from '../components/Loading';
import { 
  FaSwimmingPool, FaBicycle, FaCheckCircle, FaPlay
} from 'react-icons/fa';

export default function AboutPage() {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const response = await getStaff();
      setStaff(response.data || response); 
      setError(null);
    } catch (err) {
      setError('Failed to load staff data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 py-16">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
            <div className="relative h-96">
              <img 
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop" 
                className="w-full h-full object-cover"
                alt="About Us Hero"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
            </div>

            <div className="p-8 space-y-4">
              <span className="bg-[#e8f3f0] text-[#14926d] text-[10px] font-bold px-3 py-1 rounded uppercase tracking-widest inline-block">Luxury Hotel</span>
              <h1 className="text-5xl font-black text-gray-900">About Fixyland</h1>
              <p className="text-gray-500 text-sm leading-relaxed">
                Experience world-class hospitality with our premium outdoor facilities and activities designed for your ultimate relaxation and comfort.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-[#14926d] text-white p-8 rounded-2xl relative overflow-hidden text-center shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=350&fit=crop"
                alt="Hotel"
                className="w-full h-48 object-cover rounded-xl shadow-lg mb-4"
              />

              <h3 className="text-3xl font-black mb-4 tracking-tight">Premium Rooms</h3>
              
              <div className="space-y-1 mb-8">
                <p className="text-xs font-medium text-emerald-100">Best Experience</p>
                <p className="text-xs font-medium text-emerald-100">24/7 Service Available</p>
              </div>

              <button className="w-full bg-[#eec56c] hover:bg-[#dbb359] text-gray-900 font-bold py-3 px-4 rounded-md transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-lg">
                Call Us <span className="text-lg">↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-6">
            <span className="bg-[#e8f3f0] text-[#14926d] text-[10px] font-bold px-3 py-1 rounded uppercase tracking-widest">Luxury Hotel</span>
            <h2 className="text-5xl font-black leading-tight text-gray-900">
              We Provide Outdoor Activities <br /> To All Visitors
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-lg">
              Experience world-class hospitality with our premium outdoor facilities and activities designed for your ultimate relaxation.
            </p>
            
            <div className="grid grid-cols-2 gap-6 py-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#f3f6f5] rounded-full flex items-center justify-center text-[#14926d] text-2xl shadow-sm">
                  <FaSwimmingPool />
                </div>
                <h4 className="font-bold text-sm leading-tight">The Best <br /> Swimming Pool</h4>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#f3f6f5] rounded-full flex items-center justify-center text-[#14926d] text-2xl shadow-sm">
                  <FaBicycle />
                </div>
                <h4 className="font-bold text-sm leading-tight">The Best <br /> Cycling</h4>
              </div>
            </div>

            <ul className="space-y-3 text-[13px] text-gray-500 font-medium">
              <li className="flex items-center gap-3"><FaCheckCircle className="text-[#14926d]" /> Premium amenities and world-class service</li>
              <li className="flex items-center gap-3"><FaCheckCircle className="text-[#14926d]" /> Expert staff dedicated to your comfort</li>
            </ul>
            
            <button className="bg-[#14926d] text-white px-8 py-4 rounded text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#0f7a5b] transition-all shadow-lg">
              Discover More <span className="text-lg">↗</span>
            </button>
          </div>

          <div className="relative h-[550px]">
            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500" className="absolute top-0 right-0 w-[70%] h-[320px] object-cover rounded-3xl shadow-2xl z-10" alt="View 1" />
            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500" className="absolute bottom-10 left-0 w-[70%] h-[320px] object-cover rounded-3xl shadow-2xl z-20 border-[10px] border-white" alt="View 2" />
            <div className="absolute bottom-24 right-4 bg-[#1a1a1a] text-white p-8 rounded-3xl z-30 shadow-2xl max-w-[220px]">
               <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-2xl mb-4">🍽️</div>
               <h4 className="font-bold text-lg mb-2">Restaurants</h4>
               <p className="text-[11px] text-gray-400">Fine dining experience with international cuisine.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#14926d] py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Luxury Rooms', val: '305+' },
            { label: 'Regular Guests', val: '650+' },
            { label: 'Team Member', val: '80+' },
            { label: 'Beaches', val: '75+' }
          ].map((stat, i) => (
            <div key={i} className="text-center text-white border-r border-white/20 last:border-0">
              <h3 className="text-5xl font-black mb-2">{stat.val}</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-32 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <div>
            <span className="text-[#14926d] text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">Our Skills</span>
            <h2 className="text-5xl font-black text-gray-900">Why Choose for us?</h2>
          </div>
          <div className="space-y-7">
            {[
              { label: 'Services', val: '85%' },
              { label: 'Chef Master', val: '65%' },
              { label: 'Design', val: '92%' },
              { label: 'IT Solution', val: '58%' }
            ].map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between text-[11px] font-black uppercase mb-3 tracking-wider">
                  <span>{skill.label}</span>
                  <span className="text-[#14926d]">{skill.val}</span>
                </div>
                <div className="h-[6px] bg-gray-100 rounded-full">
                  <div className="h-full bg-[#14926d] rounded-full" style={{ width: skill.val }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800" className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl" alt="Skills Room" />
          <img src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400" className="absolute -bottom-12 -left-12 w-1/2 h-56 object-cover rounded-3xl border-[10px] border-white shadow-2xl" alt="Small view" />
        </div>
      </section>

      <section className="bg-[#14926d] py-32 text-center text-white relative">
        <div className="relative z-10 max-w-3xl mx-auto space-y-10">
          <span className="bg-white/20 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase border border-white/30">Amazing Experience</span>
          <h2 className="text-5xl md:text-6xl font-black leading-tight">Relax And Enjoy With Our <br /> Hotel & Resort</h2>
          <button className="w-20 h-20 bg-white text-[#14926d] rounded-full flex items-center justify-center mx-auto shadow-2xl hover:scale-110 transition-transform">
            <FaPlay className="ml-1 text-2xl" />
          </button>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-28">
        <div className="text-center mb-20">
          <span className="text-[#14926d] text-[11px] font-bold uppercase tracking-[0.2em] mb-4 block">Fixyland Staff</span>
          <h2 className="text-5xl font-black text-gray-900">Expert Staff Persons</h2>
        </div>
        
        {error && <p className="text-red-500 text-center">{error}</p>}
        
        {loading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {staff.map((person) => (
              <StaffCard key={person._id} staff={person} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-[#f3f6f5] py-24 text-center">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-[#14926d] text-[10px] font-bold uppercase tracking-widest mb-4 block">
            Our Clients
          </span>
          <h2 className="text-4xl font-black text-gray-900 mb-16">
            We Have More Than 150+ <br /> Global Clients
          </h2>
          
          <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 grayscale opacity-30 hover:opacity-60 transition-all duration-500">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 border-2 border-gray-400 rounded-full flex items-center justify-center text-3xl">
                <FaSwimmingPool />
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 border-2 border-gray-400 rotate-45 flex items-center justify-center text-3xl">
                <div className="-rotate-45">🏨</div>
              </div>
            </div>

            <div className="flex flex-col items-center">
               <div className="text-5xl font-serif font-black tracking-tighter border-y-2 border-gray-400 py-1">
                 H
               </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-20 h-12 border-2 border-gray-400 rounded-lg flex items-center justify-center text-3xl italic font-black">
                STAY
              </div>
            </div>

            <div className="flex flex-col items-center">
               <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center text-white text-3xl">
                 <FaBicycle />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}