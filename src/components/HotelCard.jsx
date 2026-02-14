export default function HotelCard({ hotel }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="w-full h-56 object-cover"
      />
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2">{hotel.name}</h3>
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{hotel.description}</p>
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Price</p>
            <span className="text-2xl font-bold text-primary">${hotel.price}</span>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 mb-1">Rooms</p>
            <span className="text-lg font-semibold text-gray-900">{hotel.rooms}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {hotel.amenities.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-md font-medium">
              {amenity}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
