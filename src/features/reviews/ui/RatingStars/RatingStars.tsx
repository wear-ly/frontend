import { useState } from 'react';
import { faStar as emptyStar } from '@fortawesome/free-regular-svg-icons';
import { faStar as filledStar } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type RatingStarsProps = {
  rating: number | null;
  onRatingChange: (rating: number) => void;
};

export default function RatingStars({ rating, onRatingChange }: RatingStarsProps) {
  const [hoverRating, setHoverRating] = useState<number>(0);

  const stars = Array.from({ length: 5 });

  return (
    <div className="flex items-center gap-2 text-lg text-dark">
      {stars.map((_, index) => {
        const isActive = index < (hoverRating || rating || 0);

        return (
          <FontAwesomeIcon
            key={index}
            icon={isActive ? filledStar : emptyStar}
            onMouseEnter={() => setHoverRating(index + 1)}
            onMouseLeave={() => setHoverRating(0)}
            onClick={() => onRatingChange(index + 1)}
            className="cursor-pointer"
          />
        );
      })}
    </div>
  );
}
