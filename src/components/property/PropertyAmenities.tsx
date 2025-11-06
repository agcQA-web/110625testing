import {
  Wifi,
  Car,
  Tv,
  Wind,
  WashingMachine,
  Waves,
  Bath,
  ChefHat,
} from "lucide-react";

interface Amenity {
  name: string;
  icon: string;
}

interface PropertyAmenitiesProps {
  amenities: Amenity[];
}

const iconMap: Record<string, any> = {
  wifi: Wifi,
  car: Car,
  tv: Tv,
  wind: Wind,
  "washing-machine": WashingMachine,
  waves: Waves,
  bath: Bath,
  "chef-hat": ChefHat,
};

export default function PropertyAmenities({
  amenities = [],
}: PropertyAmenitiesProps) {
  const displayedAmenities = amenities.slice(0, 10);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">What this place offers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayedAmenities.map((amenity, index) => {
          const Icon = iconMap[amenity.icon] || Wifi;
          return (
            <div key={index} className="flex items-center gap-4 py-2">
              <Icon className="h-6 w-6" />
              <span className="text-base">{amenity.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
