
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

  useEffect(() => { fetchStaff(); }, []);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const response = await getStaff();
      setStaff(response.data || response);
      setError(null);
    } catch (err) { setError('Failed to load staff data'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">


      <section className="relative h-[480px] flex items-center justify-center text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-6xl font-black mb-4 tracking-tight">About Us</h1>
          <div className="flex justify-center items-center gap-2 text-sm font-bold uppercase tracking-[0.3em]">
            <span className="text-gray-300">Home</span>
            <span className="text-[#eec56c]">/</span>
            <span>About Us</span>
          </div>
        </div>
      </section>


      <section className="max-w-7xl mx-auto px-4 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">


          <div className="space-y-7">
            <span className="bg-[#e8f3f0] text-[#14926d] text-[11px] font-bold px-3 py-1.5 rounded uppercase tracking-widest inline-block">Luxury Hotel</span>
            <h2 className="text-5xl font-black leading-[1.15] text-gray-900">
              We Provide Outdoor Activities <br /> To All Visitors
            </h2>
            <p className="text-gray-500 text-[15px] leading-loose max-w-lg">
              There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour.
            </p>


            <div className="grid grid-cols-2 gap-8 py-4 border-b border-gray-100 pb-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#f3f6f5] rounded-full flex items-center justify-center text-[#14926d] text-3xl shadow-sm transition-transform hover:scale-110">
                  <FaSwimmingPool />
                </div>
                <h4 className="font-black text-[15px] leading-tight">The Best <br /> Swimming Pool</h4>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#f3f6f5] rounded-full flex items-center justify-center text-[#14926d] text-3xl shadow-sm transition-transform hover:scale-110">
                  <FaBicycle />
                </div>
                <h4 className="font-black text-[15px] leading-tight">The Best <br /> Stationary Bike</h4>
              </div>
            </div>


            <ul className="space-y-4">
              {['It is a long fact that a reader will be distracted by the readable', 'Lorem Ipsum is simply dummy of the printing and industry'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[14px] text-gray-600 font-medium">
                  <FaCheckCircle className="text-[#14926d]" /> {item}
                </li>
              ))}
            </ul>

            <button className="bg-[#14926d] text-white px-10 py-5 rounded-md text-[12px] font-black uppercase tracking-widest hover:bg-[#0f7a5b] transition-all shadow-xl flex items-center gap-2">
              Discover More <span className="text-lg">↗</span>
            </button>
          </div>


          <div className="relative h-[620px]">

            <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=700" className="absolute top-0 right-0 w-[85%] h-[400px] object-cover rounded-3xl shadow-2xl z-0" alt="Hotel View" />


            <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=500" className="absolute bottom-10 left-0 w-[70%] h-[350px] object-cover rounded-3xl shadow-2xl border-[12px] border-white z-10" alt="Room View" />


            <div className="absolute bottom-24 right-4 bg-[#1a1a1a] text-white p-10 rounded-3xl z-20 shadow-2xl max-w-[240px]">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center text-3xl mb-5">🍽️</div>
              <h4 className="font-black text-xl mb-3 tracking-tight">Restaurants</h4>
              <p className="text-[12px] text-gray-400 leading-relaxed italic">Donec in quis the sed pellentesque velit. Donec id velit arcu posuere.</p>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[#14926d] py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
          {[
            { label: 'Luxury Rooms', val: '305+' },
            { label: 'Regular Guests', val: '650+' },
            { label: 'Team Member', val: '80+' },
            { label: 'Beaches', val: '75+' }
          ].map((stat, i) => (
            <div key={i} className="text-center text-white border-r border-white/20 last:border-0 pr-4">
              <h3 className="text-6xl font-black mb-3 tracking-tighter italic">{stat.val}</h3>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-emerald-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-32 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-10">
          <div>
            <span className="text-[#14926d] text-[12px] font-bold uppercase tracking-[0.2em] mb-4 block">Our Skills</span>
            <h2 className="text-5xl font-black text-gray-900 leading-tight">Why Choose for us?</h2>
            <p className="text-gray-400 mt-5 text-[15px] leading-relaxed">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.</p>
          </div>
          <div className="space-y-8">
            {[
              { label: 'Services', val: '85%' },
              { label: 'Chef Master', val: '65%' },
              { label: 'Design', val: '92%' },
              { label: 'IT Solution', val: '58%' }
            ].map((skill, i) => (
              <div key={i}>
                <div className="flex justify-between text-[13px] font-black uppercase mb-3 tracking-wider">
                  <span>{skill.label}</span>
                  <span className="text-[#14926d]">{skill.val}</span>
                </div>
                <div className="h-[3px] bg-gray-100 rounded-full">
                  <div className="h-full bg-[#14926d] rounded-full" style={{ width: skill.val }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative group">
          <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800" className="w-full h-[550px] object-cover rounded-[3rem] shadow-2xl transition-transform group-hover:scale-[1.02] duration-500" alt="Hotel Interior" />
          <img src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400" className="absolute -bottom-10 -left-10 w-1/2 h-64 object-cover rounded-3xl border-[15px] border-white shadow-2xl z-20" alt="Small view" />
        </div>
      </section>


      <section className="bg-[#14926d] py-32 text-center text-white relative">
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-10">
          <span className="bg-white/10 px-6 py-2 rounded-full text-[11px] font-bold uppercase border border-white/20 tracking-widest">Amazing Experience</span>
          <h2 className="text-5xl md:text-7xl font-black leading-tight italic tracking-tight">Relax And Enjoy With Our <br /> Hotel & Resort</h2>
          <div className="pt-4">
            <button className="w-24 h-24 bg-white text-[#14926d] rounded-full flex items-center justify-center mx-auto shadow-3xl hover:scale-110 transition-transform active:scale-95 group">
              <FaPlay className="ml-1 text-2xl group-hover:text-emerald-700" />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-32">
        <div className="text-center mb-20">
          <span className="text-[#14926d] text-[12px] font-black uppercase tracking-[0.2em] mb-4 block">Fixyland Staff</span>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">Expert Staff Persons</h2>
        </div>
        {loading ? <Loading /> : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {staff.map((person) => (
              <StaffCard key={person._id} staff={person} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}