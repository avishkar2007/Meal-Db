import React from 'react';

const About = () => {
  return (
    <div className="instructions-section" style={{ marginTop: '5vh' }}>
      <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '1rem' }}>About MealFinder</h2>
      <p style={{ color: '#cbd5e1', fontSize: '1.1rem', marginBottom: '1rem' }}>
        This app uses React, React Router, and modern glassmorphism UI principles to display data dynamically from TheMealDB API.
      </p>
    </div>
  );
};

export default About;