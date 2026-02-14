import { FaFacebookF, FaTwitter, FaInstagram, FaBehance, FaPaperPlane, FaCheckCircle } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10 font-sans relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. Logo & Socials */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="text-3xl">🏢</div> {/* Replace with your actual Logo Icon */}
              <h3 className="text-2xl font-black tracking-tight">Fixyland</h3>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Nam libero tempore cum soluta nobis eseligendi optio cumque nihile impedit quo minus maxime placeat facere
            </p>
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaBehance].map((Icon, index) => (
                <a key={index} href="#" className="w-10 h-10 bg-[#1d1d1d] flex items-center justify-center rounded-md hover:bg-[#14926d] transition-colors text-sm">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Explore Links */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">About Hotel</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Hotel Staff</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Latest News</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* 3. Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-wider">Contact</h4>
            <div className="space-y-6 text-sm">
              <p className="text-gray-500 leading-relaxed">
                7631 Sabina Park, 115 Devon Isle,<br />Louisiana, USA
              </p>
              <p className="text-white font-bold text-lg">(+1) 987 654 3210</p>
              <p className="text-gray-500 underline decoration-gray-700 underline-offset-4">info@domain.com</p>
            </div>
          </div>

          {/* 4. Newsletter Card */}
          <div className="lg:col-span-1">
            <div className="bg-[#1a1a1a] p-8 rounded-2xl shadow-2xl">
              <h4 className="text-xl font-black mb-6 uppercase tracking-tight">Newsletter</h4>
              <div className="relative mb-6 border-b border-gray-700">
                <input
                  type="email"
                  placeholder="Ex. info@domain.com"
                  className="w-full bg-transparent py-3 pr-10 text-sm outline-none placeholder-gray-600"
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#14926d]">
                  <FaPaperPlane />
                </button>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-gray-400">
                <FaCheckCircle className="text-white text-xs" />
                <span>I agree to all terms and policies</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-gray-600">
          <p>© Copyright 2026 Fixyland. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Terms and Conditions</a>
            <span className="text-gray-800">|</span>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
