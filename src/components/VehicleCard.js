import React from 'react';
import './VehicleCard.css';

function VehicleCard({ type, description, image }) {
  return (
    <div className="vehicle-card">
      <img src={image} alt={type} />
      <h3>{type}</h3>
      <p>{description}</p>
    </div>
  );
}

export default VehicleCard;
