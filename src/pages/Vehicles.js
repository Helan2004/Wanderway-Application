import React from 'react';
import VehicleCard from '../components/VehicleCard';
import './Vehicles.css';

// Import local images
import CarImg from '../assets/images/car.jpg';
import BikeImg from '../assets/images/bike.jpg';
import BusImg from '../assets/images/bus.jpg';

const vehicles = [
  { id: 1, type: 'Car', description: 'Comfortable cars for your trips', image: CarImg },
  { id: 2, type: 'Bike', description: 'Bikes for adventurous rides', image: BikeImg },
  { id: 3, type: 'Bus', description: 'Buses for group tours', image: BusImg },
];

function Vehicles() {
  return (
    <div className="vehicles">
      <h2>Our Vehicles</h2>
      <div className="vehicle-cards">
        {vehicles.map((v) => (
          <VehicleCard key={v.id} type={v.type} description={v.description} image={v.image} />
        ))}
      </div>
    </div>
  );
}

export default Vehicles;
