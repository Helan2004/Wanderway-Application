import React from 'react';
import './TourCard.css';

function TourCard({ name, description, image }) {
  return (
    <div className="tour-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{description}</p>
      <button>Book Now</button>
    </div>
  );
}

export default TourCard;
