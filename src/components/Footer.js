import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} MealFinder App. Powered by TheMealDB.</p>
    </footer>
  );
};

export default Footer;