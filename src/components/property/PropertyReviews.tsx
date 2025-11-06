import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Star } from "lucide-react";

interface Review {
  id: string;
  user: string;
  avatar: string;
  date: string;
  rating: number;
  text: string;
}

interface PropertyReviewsProps {
  rating: number;
  reviewCount: number;
  reviews: Review[];
}

export default function PropertyReviews({
  rating = 0,
  reviewCount = 0,
  reviews = [],
}: PropertyReviewsProps) {
  return (
    <div className="space-y-6">
      {/* Overall Rating */}
      <div className="flex items-center gap-2">
        <Star className="h-6 w-6 fill-current" />
        <h2 className="text-2xl font-semibold">
          {rating} · {reviewCount} reviews
        </h2>
      </div>

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.map((review) => (
          <div key={review.id} className="space-y-3">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={review.avatar} alt={review.user} />
                <AvatarFallback>{review.user[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{review.user}</p>
                <p className="text-sm text-gray-600">{review.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-base text-gray-700 leading-relaxed">
              {review.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
