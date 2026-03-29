import React from "react";
import { Bars, Row, BarTrack, BarFill } from '../StyledComponents'

export interface BreakdownItem {
  stars: number;
  count: number;
}

interface RatingBreakdownProps {
  breakdown: BreakdownItem[];
}

export const RatingBreakdown: React.FC<RatingBreakdownProps> = ({ breakdown }) => {
  const total = breakdown.reduce((sum, item) => sum + item.count, 0);

  return (
    <Bars>
      {breakdown.map(({ stars, count }) => {
        const percentage = (count / total) * 100;
        return (
          <Row key={stars}>
            <span aria-label={`${stars} stars`}>{stars}</span>
            <BarTrack aria-hidden="true">
              <BarFill width={percentage} />
            </BarTrack>
            <span>{count}</span>
          </Row>
        );
      })}
    </Bars>
  );
};