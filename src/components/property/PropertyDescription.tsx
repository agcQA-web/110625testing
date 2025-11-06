import { useState } from "react";
import { Button } from "../ui/button";
import { ChevronRight } from "lucide-react";

interface PropertyDescriptionProps {
  description: string;
}

export default function PropertyDescription({
  description = "No description available.",
}: PropertyDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = description.length > 300;
  const displayText = isExpanded || !shouldTruncate 
    ? description 
    : description.slice(0, 300) + "...";

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">About this place</h2>
      <div className="space-y-4">
        <p className="text-base leading-relaxed text-gray-700">{displayText}</p>
        {shouldTruncate && (
          <Button
            variant="link"
            className="p-0 h-auto font-semibold text-base flex items-center gap-1 underline"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "Show less" : "Show more"}
            <ChevronRight className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
          </Button>
        )}
      </div>
    </div>
  );
}
