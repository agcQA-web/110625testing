import { useState } from "react";
import { Dialog, DialogContent } from "../ui/dialog";
import { Button } from "../ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface PropertyGalleryProps {
  images: string[];
}

export default function PropertyGallery({ images = [] }: PropertyGalleryProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (images.length === 0) return null;

  return (
    <>
      {/* Gallery Grid */}
      <div className="relative grid grid-cols-4 grid-rows-2 gap-2 h-[400px] lg:h-[500px] rounded-xl overflow-hidden">
        {/* Main large image */}
        <div className="col-span-4 lg:col-span-2 row-span-2 relative group cursor-pointer">
          <img
            src={images[0]}
            alt="Property main view"
            className="w-full h-full object-cover"
            onClick={() => {
              setCurrentImageIndex(0);
              setIsModalOpen(true);
            }}
          />
        </div>

        {/* Four smaller images */}
        {images.slice(1, 5).map((image, index) => (
          <div
            key={index}
            className="col-span-2 lg:col-span-1 row-span-1 relative group cursor-pointer"
          >
            <img
              src={image}
              alt={`Property view ${index + 2}`}
              className="w-full h-full object-cover"
              onClick={() => {
                setCurrentImageIndex(index + 1);
                setIsModalOpen(true);
              }}
            />
          </div>
        ))}

        {/* Show all photos button */}
        <Button
          variant="outline"
          className="absolute bottom-4 right-4 bg-white hover:bg-gray-50 border-black text-sm font-semibold"
          onClick={() => setIsModalOpen(true)}
        >
          Show all photos
        </Button>
      </div>

      {/* Full-screen Modal Gallery */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-full h-full p-0 bg-black">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 left-4 z-50 text-white hover:bg-white/20"
              onClick={() => setIsModalOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Image counter */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-black/50 text-white px-4 py-2 rounded-full text-sm">
              {currentImageIndex + 1} / {images.length}
            </div>

            {/* Previous button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 z-50 text-white hover:bg-white/20 h-12 w-12"
              onClick={handlePrevious}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>

            {/* Current image */}
            <img
              src={images[currentImageIndex]}
              alt={`Property view ${currentImageIndex + 1}`}
              className="max-w-[90%] max-h-[90%] object-contain"
            />

            {/* Next button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 z-50 text-white hover:bg-white/20 h-12 w-12"
              onClick={handleNext}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
