import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Search, Facebook, Instagram, Twitter, ChevronDown, ArrowUpRight } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full font-sans">
      <div className="bg-[#1a7956] text-white py-2.5 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center text-[12px] sm:text-[13px] font-medium">
          <div className="flex gap-4 sm:gap-8 items-center">
            <span className="flex items-center gap-2">
              <span className="text-[#e5c163] text-[8px] leading-none mb-0.5">■</span> 7631 Sabina Park, 115 Devon Isle, USA
            </span>
            <span className="hidden md:flex items-center gap-2">
              <span className="text-[#e5c163] text-[8px] leading-none mb-0.5">■</span> info@domain.com
            </span>
            <span className="hidden sm:flex items-center gap-2">
              <span className="text-[#e5c163] text-[8px] leading-none mb-0.5">■</span> (+1) 987 654 3210
            </span>
          </div>
          <div className="flex gap-4 sm:gap-6 items-center">
            <a href="#" className="hover:text-[#e5c163] transition" title="Facebook"><Facebook size={14} /></a>
            <a href="#" className="hover:text-[#e5c163] transition" title="Twitter"><Twitter size={14} /></a>
            <a href="#" className="hover:text-[#e5c163] transition" title="Instagram"><Instagram size={14} /></a>
            <a href="#" className="hover:text-[#e5c163] transition font-bold text-[12px] tracking-tight" title="Behance">Bē</a>
          </div>
        </div>
      </div>

      <nav className="bg-[#222222] text-white relative h-[80px] sm:h-[100px]">
        <div className="max-w-[1400px] mx-auto h-full flex justify-between items-center px-4 lg:px-0">
          
          <div className="absolute left-0 top-0 bottom-0 z-20">
            <div className="bg-white h-full flex items-center pl-6 sm:pl-10 pr-16 sm:pr-28" 
                 style={{ clipPath: 'polygon(0 0, 82% 0, 100% 100%, 0% 100%)' }}>
              <Link to="/" className="flex items-center gap-3">
                <div className="relative">
                  <svg className="w-10 h-10 sm:w-12 sm:h-12" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="18" y="12" width="12" height="26" stroke="#1a7956" strokeWidth="2.5" />
                    <rect x="30" y="20" width="6" height="18" stroke="#1a7956" strokeWidth="2.5" />
                    <g stroke="#1a7956" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 38V28M12 28L8 24M12 28L16 24M12 28L10 21M12 28L14 21" />
                      <path d="M42 38V28M42 28L38 24M42 28L46 24M42 28L40 21M42 28L44 21" />
                    </g>
                    <g fill="#e5c163">
                      <rect x="21" y="16" width="2" height="2" />
                      <rect x="25" y="16" width="2" height="2" />
                      <rect x="21" y="22" width="2" height="2" />
                      <rect x="25" y="22" width="2" height="2" />
                      <rect x="21" y="28" width="2" height="2" />
                      <rect x="25" y="28" width="2" height="2" />
                      <rect x="32" y="24" width="2" height="2" />
                      <rect x="32" y="30" width="2" height="2" />
                    </g>
                  </svg>
                </div>
                <span className="text-black font-black text-2xl sm:text-3xl tracking-">Fixyland</span>
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex flex-1 justify-center ml-72 xl:ml-80">
            <ul className="flex gap-8 xl:gap-10 items-center">
              <li>
                <Link to="/" className="text-white hover:text-[#e5c163] transition font-bold text-[14px] flex items-center gap-1.5 group">
                  Home <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white hover:text-[#e5c163] transition font-bold text-[14px] flex items-center gap-1.5 group">
                  About <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                </Link>
              </li>
              <li>
                <button className="text-white hover:text-[#e5c163] transition font-bold text-[14px] flex items-center gap-1.5 group">
                  Rooms & Suites <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
              </li>
              <li>
                <button className="text-white hover:text-[#e5c163] transition font-bold text-[14px] flex items-center gap-1.5 group">
                  Services <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
              </li>
              <li>
                <button className="text-white hover:text-[#e5c163] transition font-bold text-[14px] flex items-center gap-1.5 group">
                  Blog <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                </button>
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-3 pr-4 lg:pr-8 ml-auto lg:ml-0">
            <button className="w-11 h-11 h sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-[#e5c163] hover:text-black transition flex items-center justify-center">
              <Search size={22} strokeWidth={2.5} />
            </button>
            <button 
              className="lg:hidden w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center"
              onClick={() => setIsOpen(!isOpen)}
            >
              <Menu size={22} strokeWidth={2.5} />
            </button>
            <div className="hidden lg:flex items-center gap-4">
              <button className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition">
                <Menu size={22} strokeWidth={2.5} />
              </button>
              <Link 
                to="/booking" 
                className="bg-[#e5c163] hover:bg-[#d4b052] text-black px-6 sm:px-8 py-3.5 sm:py-4 rounded transition font-black flex items-center gap-2 text-[13px] sm:text-[14px] shadow-lg whitespace-nowrap ml-2 uppercase tracking-wide"
              >
                Book Your Stay
                <ArrowUpRight size={20} strokeWidth={3} />
              </Link>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#222222] border-t border-white/10 z-50 py-8 px-6 shadow-2xl animate-in slide-in-from-top duration-300">
            <ul className="flex flex-col gap-6">
              <li><Link to="/" className="text-white font-bold text-lg block hover:text-[#e5c163]" onClick={() => setIsOpen(false)}>Home</Link></li>
              <li><Link to="/about" className="text-white font-bold text-lg block hover:text-[#e5c163]" onClick={() => setIsOpen(false)}>About</Link></li>
              <li><button className="text-white font-bold text-lg block hover:text-[#e5c163]">Rooms & Suites</button></li>
              <li><button className="text-white font-bold text-lg block hover:text-[#e5c163]">Services</button></li>
              <li><button className="text-white font-bold text-lg block hover:text-[#e5c163]">Blog</button></li>
              <li className="pt-6 border-t border-white/10">
                <Link 
                  to="/booking" 
                  className="bg-[#e5c163] text-black px-6 py-4 rounded font-black flex items-center justify-center gap-2 w-full uppercase"
                  onClick={() => setIsOpen(false)}
                >
                  Book Your Stay <ArrowUpRight size={20} strokeWidth={3} />
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}