import React from 'react';
import './Home.css';
import Banner from '../assets/images/banner.png';
import Goa from '../assets/images/goa.jpg';
import Kerala from '../assets/images/kerala.jpg';
import Rajasthan from '../assets/images/rajasthan.jpg';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <h1>Welcome to Wanderway</h1>
      <p>Your gateway to amazing tours across India!</p>
      <img src={Banner} alt="Travel Banner" />

      {/* Popular Destinations */}
      <div className="popular-destinations">
        <h2>Popular Destinations</h2>
        <div className="destinations-list">
          <div className="destination-card">
            <img src={Goa} alt="Goa" />
            <h3>Goa</h3>
            <p>Beaches, nightlife, and fun!</p>
          </div>
          <div className="destination-card">
            <img src={Kerala} alt="Kerala" />
            <h3>Kerala</h3>
            <p>Backwaters and lush greenery.</p>
          </div>
          <div className="destination-card">
            <img src={Rajasthan} alt="Rajasthan" />
            <h3>Rajasthan</h3>
            <p>Royal palaces and deserts.</p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="why-choose-us">
        <h2>Why Travel With Wanderway?</h2>
        <ul>
          <li>✔ Affordable and comfortable rides</li>
          <li>✔ Wide choice of Cars, Bikes, and Buses</li>
          <li>✔ Explore the best of India with expert guidance</li>
          <li>✔ 24/7 Customer support</li>
        </ul>
      </div>

      {/* Call To Action */}
      <div className="cta">
        <h2>Plan Your Next Adventure Today!</h2>
        <button onClick={() => window.location.href="/contact"}>Book Now</button>
      </div>
    </div>
  );
}

export default Home;

