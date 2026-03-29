import React from "react";
import { StarBoxFill, StarIcon, StarsRow, StarBox } from '../StyledComponents'

interface StarRatingProps {
  rating: number;
}

export const StarRating: React.FC<StarRatingProps> = ({ rating }) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    const diff = rating - (i - 1);
    const fillPercent = Math.max(0, Math.min(diff, 1)) * 100;

    stars.push(
      <StarBox key={i} aria-hidden="true">
        <StarBoxFill width={fillPercent} />
        <StarIcon />
      </StarBox>
    );
  }

  return (
    <StarsRow role="img" aria-label={`Rating: ${rating} out of 5`}>
      {stars}
    </StarsRow>
  );
};
