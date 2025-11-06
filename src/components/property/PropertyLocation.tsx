import { MapPin } from "lucide-react";

interface PropertyLocationProps {
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export default function PropertyLocation({
  location = "Location",
  coordinates = { lat: 0, lng: 0 },
}: PropertyLocationProps) {
  // Using a static map image from a mapping service
  const mapUrl = `https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/pin-s+FF385C(${coordinates.lng},${coordinates.lat})/${coordinates.lng},${coordinates.lat},12,0/600x400@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw`;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Where you'll be</h2>
      <div className="space-y-4">
        <div className="w-full h-[400px] rounded-xl overflow-hidden bg-gray-100 relative">
          <img
            src={mapUrl}
            alt={`Map showing ${location}`}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback to a simple placeholder if map fails to load
              e.currentTarget.src = `https://via.placeholder.com/600x400/e5e7eb/6b7280?text=${encodeURIComponent(location)}`;
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-[#FF385C] text-white p-3 rounded-full shadow-lg">
              <MapPin className="h-6 w-6" />
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-2">{location}</h3>
          <p className="text-gray-600">
            Exact location provided after booking
          </p>
        </div>
      </div>
    </div>
  );
}
