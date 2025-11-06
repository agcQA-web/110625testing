import { useState } from "react";
import PropertyGallery from "./property/PropertyGallery";
import BookingCard from "./property/BookingCard";
import PropertyHeader from "./property/PropertyHeader";
import PropertyAmenities from "./property/PropertyAmenities";
import PropertyDescription from "./property/PropertyDescription";
import PropertyReviews from "./property/PropertyReviews";
import PropertyLocation from "./property/PropertyLocation";
import { Separator } from "./ui/separator";

const mockProperty = {
  id: "1",
  title: "Stunning Beachfront Villa with Ocean Views",
  location: "Malibu, California",
  pricePerNight: 450,
  rating: 4.95,
  reviewCount: 128,
  host: {
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    joinedDate: "2019"
  },
  details: {
    guests: 8,
    bedrooms: 4,
    beds: 5,
    bathrooms: 3
  },
  images: [
    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
  ],
  description: "Escape to this breathtaking beachfront villa where luxury meets tranquility. Wake up to panoramic ocean views from every room, enjoy direct beach access, and relax in your private infinity pool. This stunning property features floor-to-ceiling windows, modern coastal design, and premium amenities throughout. Perfect for families or groups seeking an unforgettable coastal retreat with world-class sunsets and the sound of waves as your soundtrack.",
  amenities: [
    { name: "Ocean view", icon: "waves" },
    { name: "Wifi", icon: "wifi" },
    { name: "Kitchen", icon: "chef-hat" },
    { name: "Free parking", icon: "car" },
    { name: "Pool", icon: "waves" },
    { name: "Hot tub", icon: "bath" },
    { name: "TV", icon: "tv" },
    { name: "Air conditioning", icon: "wind" },
    { name: "Washer", icon: "washing-machine" },
    { name: "Dryer", icon: "wind" }
  ],
  reviews: [
    {
      id: "1",
      user: "Michael Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
      date: "March 2024",
      rating: 5,
      text: "Absolutely incredible property! The views were even better than the photos. Sarah was an amazing host and very responsive. The house was spotless and had everything we needed. We spent most of our time on the deck watching the sunset. Can't wait to come back!"
    },
    {
      id: "2",
      user: "Emily Rodriguez",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      date: "February 2024",
      rating: 5,
      text: "This place exceeded all expectations. The location is perfect, right on the beach with stunning views. The house is beautifully decorated and very comfortable. We loved the outdoor space and the pool. Highly recommend for a relaxing getaway!"
    },
    {
      id: "3",
      user: "David Thompson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
      date: "January 2024",
      rating: 5,
      text: "Perfect vacation home! Everything was exactly as described. The kitchen was well-equipped, beds were comfortable, and the beach access was amazing. Sarah provided great local recommendations. Would definitely stay here again."
    }
  ],
  coordinates: {
    lat: 34.0259,
    lng: -118.7798
  }
};

export default function PropertyListing() {
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();
  const [guests, setGuests] = useState(1);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-20 py-6">
        {/* Property Gallery */}
        <PropertyGallery images={mockProperty.images} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 mt-8">
          {/* Left Column - Property Details */}
          <div className="lg:col-span-2 space-y-8">
            <PropertyHeader
              title={mockProperty.title}
              location={mockProperty.location}
              rating={mockProperty.rating}
              reviewCount={mockProperty.reviewCount}
              host={mockProperty.host}
              details={mockProperty.details}
            />

            <Separator />

            <PropertyAmenities amenities={mockProperty.amenities} />

            <Separator />

            <PropertyDescription description={mockProperty.description} />

            <Separator />

            <PropertyReviews
              rating={mockProperty.rating}
              reviewCount={mockProperty.reviewCount}
              reviews={mockProperty.reviews}
            />

            <Separator />

            <PropertyLocation
              location={mockProperty.location}
              coordinates={mockProperty.coordinates}
            />
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <BookingCard
                pricePerNight={mockProperty.pricePerNight}
                rating={mockProperty.rating}
                reviewCount={mockProperty.reviewCount}
                checkIn={checkIn}
                checkOut={checkOut}
                guests={guests}
                onCheckInChange={setCheckIn}
                onCheckOutChange={setCheckOut}
                onGuestsChange={setGuests}
                maxGuests={mockProperty.details.guests}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
