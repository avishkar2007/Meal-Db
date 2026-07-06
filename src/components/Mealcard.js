import React from 'react';
import { Link } from 'react-router-dom';

const MealCard = ({ meal }) => {
  return (
    <div className="meal-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} className="meal-card-img" />
      <div className="meal-card-body">
        <h3>{meal.strMeal}</h3>
        <div>
          {meal.strArea && <span className="badge">{meal.strArea}</span>}
          {meal.strCategory && <span className="badge category">{meal.strCategory}</span>}
        </div>
        <Link to={`/meal/${meal.idMeal}`} className="view-details-btn">
          View Recipe
        </Link>
      </div>
    </div>
  );
};

export default MealCard;