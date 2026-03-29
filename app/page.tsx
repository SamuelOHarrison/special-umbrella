import Image from "next/image";
import { ReviewsOverviewWidget } from './components/ReviewsOverviewWidget'

export default function Home() {
  return (
    <ReviewsOverviewWidget
        rating={2.6}
        breakdown={[
                     { stars: 5, count: 952 },
                     { stars: 4, count: 171 },
                     { stars: 3, count: 55 },
                     { stars: 2, count: 14 },
                     { stars: 1, count: 40 }
                     ]
                 }
        provider="feefo"
    />
  );
}
