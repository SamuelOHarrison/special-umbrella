import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ReviewsOverviewWidget } from '../app/components/ReviewsOverviewWidget';
import { BreakdownItem } from '../app/components/RatingBreakDown';

const breakdownMock: BreakDownItem[] = [
  { stars: 5, count: 952 },
  { stars: 4, count: 171 },
  { stars: 3, count: 55 },
  { stars: 2, count: 14 },
  { stars: 1, count: 40 }
];

describe('ProductRating', () => {
  test('renders correct label based on rating', () => {
    render(<ReviewsOverviewWidget rating={4.6} breakdown={breakdownMock} provider="feefo" />);
    expect(screen.getByText(/excellent/i)).toBeInTheDocument();
  });

  test('renders GOOD label', () => {
    render(<ReviewsOverviewWidget rating={3} breakdown={breakdownMock} provider="feefo" />);
    expect(screen.getByText(/good/i)).toBeInTheDocument();
  });

  test('renders BAD label', () => {
    render(<ReviewsOverviewWidget rating={1.5} breakdown={breakdownMock} provider="feefo" />);
    expect(screen.getByText(/bad/i)).toBeInTheDocument();
  });

  test('renders breakdown rows', () => {
    render(<ReviewsOverviewWidget rating={2.7} breakdown={breakdownMock} provider="feefo" />);
    expect(screen.getByText('952')).toBeInTheDocument();
  });

  test('renders star rating aria label', () => {
    render(<ReviewsOverviewWidget rating={4.6} breakdown={breakdownMock} provider="feefo" />);
    expect(screen.getByLabelText(/rating: 4.6 out of 5/i)).toBeInTheDocument();
  });
});