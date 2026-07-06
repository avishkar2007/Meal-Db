import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container" style={{ textAlign: 'center', marginTop: '10vh' }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', color: '#fff' }}>Welcome to 🍳 MealFinder</h1>
      <p style={{ fontSize: '1.2rem', color: '#cbd5e1', marginBottom: '2rem' }}>Discover beautiful recipes from all around the world.</p>
      <Link to="/meals" className="cta-btn" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>Browse All Recipes</Link>
    </div>
  );
};

export default Home;