export default function StaffCard({ staff }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="relative h-80 overflow-hidden bg-gray-200">
        <img
          src={staff.image || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop'}
          alt={staff.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-8 text-center">
        <h3 className="text-xl font-black text-gray-900 mb-2">{staff.name}</h3>
        <p className="text-[#14926d] font-bold text-sm mb-4 uppercase tracking-wider">{staff.position}</p>
        <p className="text-gray-500 text-sm leading-relaxed">{staff.bio || 'Expert professional with years of dedicated service'}</p>
        <div className="flex justify-center gap-3 mt-6">
          <button className="w-8 h-8 rounded-full bg-[#f0f4f2] hover:bg-[#14926d] text-gray-600 hover:text-white transition flex items-center justify-center text-sm">
            f
          </button>
          <button className="w-8 h-8 rounded-full bg-[#f0f4f2] hover:bg-[#14926d] text-gray-600 hover:text-white transition flex items-center justify-center text-sm">
            𝕏
          </button>
          <button className="w-8 h-8 rounded-full bg-[#f0f4f2] hover:bg-[#14926d] text-gray-600 hover:text-white transition flex items-center justify-center text-sm">
            in
          </button>
        </div>
      </div>
    </div>
  );
}
