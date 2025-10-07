import React from 'react';
import TourCard from '../components/TourCard';
import './Tours.css';

// Import local images
import GoaImg from '../assets/images/goa.jpg';
import RajasthanImg from '../assets/images/rajasthan.jpg';
import KeralaImg from '../assets/images/kerala.jpg';
import HimalayasImg from '../assets/images/himalayas.jpg';

const tours = [
  { id: 1, name: 'Goa', description: 'Beautiful beaches and nightlife', image: GoaImg },
  { id: 2, name: 'Rajasthan', description: 'Royal palaces and deserts', image: RajasthanImg },
  { id: 3, name: 'Kerala', description: 'Backwaters and hill stations', image: KeralaImg },
  { id: 4, name: 'Himalayas', description: 'Snowy mountains and trekking', image: HimalayasImg },
];

function Tours() {
  return (
    <div className="tours">
      <h2>Explore India</h2>
      <div className="tour-cards">
        {tours.map((tour) => (
          <TourCard key={tour.id} name={tour.name} description={tour.description} image={tour.image} />
        ))}
      </div>
    </div>
  );
}

export default Tours;
