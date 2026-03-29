import React from "react";
import { Container, Title, Score, Provider } from '../StyledComponents';
import { StarRating } from './StarRating';
import { RatingBreakdown } from './RatingBreakdown';

interface ReviewsOverviewWidgetProps {
  rating: number;
  provider?: string;
  breakdown: BreakdownItem[];
}

const getLabel = (rating: number) => {
  if (rating < 2) return 'BAD';
  if (rating <= 4) return 'GOOD';
  return 'EXCELLENT';
};

export const ReviewsOverviewWidget: React.FC<ReviewsOverviewWidgetProps> = ({ rating, breakdown, provider }) => {
  return (
      <Container aria-labelledby="rating-title">
        <Title id="rating-title">{getLabel(rating)}</Title>
        <StarRating rating={rating} />
        <Score>{rating} out of 5</Score>
        <Provider>
          Product Rating <strong>{provider}</strong>
        </Provider>
        <RatingBreakdown breakdown={breakdown} />
      </Container>
    );
};
