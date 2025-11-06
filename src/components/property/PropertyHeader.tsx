import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Star, Users, Bed, Bath, Home } from "lucide-react";

interface PropertyHeaderProps {
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  host: {
    name: string;
    avatar: string;
    joinedDate: string;
  };
  details: {
    guests: number;
    bedrooms: number;
    beds: number;
    bathrooms: number;
  };
}

export default function PropertyHeader({
  title = "Beautiful Property",
  location = "Location",
  rating = 0,
  reviewCount = 0,
  host = { name: "Host", avatar: "", joinedDate: "2020" },
  details = { guests: 1, bedrooms: 1, beds: 1, bathrooms: 1 },
}: PropertyHeaderProps) {
  return (
    <div className="space-y-4">
      {/* Title and Location */}
      <div>
        <h1 className="text-3xl font-semibold mb-2">{title}</h1>
        <div className="flex items-center gap-2 text-sm">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold">{rating}</span>
          </div>
          <span>·</span>
          <span className="underline font-semibold cursor-pointer hover:text-gray-700">
            {reviewCount} reviews
          </span>
          <span>·</span>
          <span className="underline font-semibold cursor-pointer hover:text-gray-700">
            {location}
          </span>
        </div>
      </div>

      {/* Host Info and Property Stats */}
      <div className="flex items-center justify-between py-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-14 w-14">
            <AvatarImage src={host.avatar} alt={host.name} />
            <AvatarFallback>{host.name[0]}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-lg">Hosted by {host.name}</h3>
            <p className="text-sm text-gray-600">Joined in {host.joinedDate}</p>
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="flex flex-wrap gap-6 text-gray-700">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          <span>{details.guests} guests</span>
        </div>
        <div className="flex items-center gap-2">
          <Home className="h-5 w-5" />
          <span>{details.bedrooms} bedrooms</span>
        </div>
        <div className="flex items-center gap-2">
          <Bed className="h-5 w-5" />
          <span>{details.beds} beds</span>
        </div>
        <div className="flex items-center gap-2">
          <Bath className="h-5 w-5" />
          <span>{details.bathrooms} baths</span>
        </div>
      </div>
    </div>
  );
}
