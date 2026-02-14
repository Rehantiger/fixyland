import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-12">
          <h1 className="text-9xl font-black text-[#14926d] mb-4">404</h1>
          <h2 className="text-5xl font-black text-gray-900 mb-6">Page Not Found</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link 
            to="/" 
            className="bg-[#14926d] hover:bg-[#0f7a5b] text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg inline-flex items-center justify-center gap-2 uppercase tracking-wide"
          >
            ← Go To Home
          </Link>
          <Link 
            to="/booking" 
            className="bg-[#e5c163] hover:bg-[#d4b052] text-gray-900 px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg inline-flex items-center justify-center gap-2 uppercase tracking-wide"
          >
            Book Now →
          </Link>
        </div>

        <div className="bg-[#f3f6f5] p-8 rounded-2xl">
          <p className="text-gray-600 mb-4">Need help? Contact us</p>
          <p className="text-[#14926d] font-bold text-lg">info@fixyland.com</p>
          <p className="text-gray-500 mt-2">(+1) 987 654 3210</p>
        </div>
      </div>
    </div>
  );
}
