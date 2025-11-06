import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Star, ChevronDown, ChevronUp } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";

interface BookingCardProps {
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  checkIn?: Date;
  checkOut?: Date;
  guests: number;
  onCheckInChange: (date: Date | undefined) => void;
  onCheckOutChange: (date: Date | undefined) => void;
  onGuestsChange: (guests: number) => void;
  maxGuests: number;
}

export default function BookingCard({
  pricePerNight = 0,
  rating = 0,
  reviewCount = 0,
  checkIn,
  checkOut,
  guests = 1,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  maxGuests = 8,
}: BookingCardProps) {
  const [isGuestSelectorOpen, setIsGuestSelectorOpen] = useState(false);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const nights = calculateNights();
  const subtotal = nights * pricePerNight;
  const serviceFee = subtotal * 0.14;
  const total = subtotal + serviceFee;

  return (
    <Card className="p-6 border border-gray-300 rounded-xl shadow-xl">
      {/* Price and Rating */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-semibold">${pricePerNight}</span>
          <span className="text-gray-600">night</span>
        </div>
        <div className="flex items-center gap-1 text-sm">
          <Star className="h-4 w-4 fill-current" />
          <span className="font-semibold">{rating}</span>
          <span className="text-gray-600">·</span>
          <span className="text-gray-600 underline cursor-pointer">
            {reviewCount} reviews
          </span>
        </div>
      </div>

      {/* Date Pickers */}
      <div className="border border-gray-400 rounded-lg overflow-hidden mb-4">
        <div className="grid grid-cols-2">
          <Popover>
            <PopoverTrigger asChild>
              <button className="text-left p-3 border-r border-b border-gray-400 hover:bg-gray-50">
                <div className="text-xs font-semibold uppercase">Check-in</div>
                <div className="text-sm">
                  {checkIn ? format(checkIn, "MM/dd/yyyy") : "Add date"}
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={onCheckInChange}
                disabled={(date) => date < new Date()}
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <button className="text-left p-3 border-b border-gray-400 hover:bg-gray-50">
                <div className="text-xs font-semibold uppercase">Checkout</div>
                <div className="text-sm">
                  {checkOut ? format(checkOut, "MM/dd/yyyy") : "Add date"}
                </div>
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={onCheckOutChange}
                disabled={(date) => date < (checkIn || new Date())}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guest Selector */}
        <Popover open={isGuestSelectorOpen} onOpenChange={setIsGuestSelectorOpen}>
          <PopoverTrigger asChild>
            <button className="w-full text-left p-3 hover:bg-gray-50 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold uppercase">Guests</div>
                <div className="text-sm">{guests} guest{guests !== 1 ? 's' : ''}</div>
              </div>
              {isGuestSelectorOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-80" align="start">
            <div className="flex items-center justify-between py-4">
              <div>
                <div className="font-semibold">Guests</div>
                <div className="text-sm text-gray-600">Ages 13 or above</div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => onGuestsChange(Math.max(1, guests - 1))}
                  disabled={guests <= 1}
                >
                  -
                </Button>
                <span className="w-8 text-center">{guests}</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 rounded-full"
                  onClick={() => onGuestsChange(Math.min(maxGuests, guests + 1))}
                  disabled={guests >= maxGuests}
                >
                  +
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Reserve Button */}
      <Button
        className="w-full bg-[#FF385C] hover:bg-[#E31C5F] text-white font-semibold py-6 text-base rounded-lg"
        onClick={() => alert("Booking functionality would be implemented here")}
      >
        Reserve
      </Button>

      {/* Price Breakdown */}
      {nights > 0 && (
        <div className="mt-6 space-y-3">
          <p className="text-center text-sm text-gray-600 mb-4">
            You won't be charged yet
          </p>
          <div className="flex justify-between text-sm">
            <span className="underline">
              ${pricePerNight} x {nights} night{nights !== 1 ? 's' : ''}
            </span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="underline">Service fee</span>
            <span>${serviceFee.toFixed(2)}</span>
          </div>
          <div className="border-t border-gray-300 pt-3 flex justify-between font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      )}
    </Card>
  );
}
