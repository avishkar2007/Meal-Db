import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MealDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.meals && data.meals.length > 0) setMeal(data.meals[0]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loader">Loading details...</div>;
  if (!meal) return <div className="no-results">Meal not found!</div>;

  const cleanIngredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") cleanIngredients.push({ ingredient, measure });
  }

  return (
    <div className="meal-detail-view">
      <button onClick={() => navigate(-1)} className="back-navigation-btn">← Go Back</button>
      <h1 className="detail-title">{meal.strMeal}</h1>
      <div style={{ marginBottom: '2rem' }}>
        <span className="badge">{meal.strArea}</span>
        <span className="badge category">{meal.strCategory}</span>
      </div>
      <div className="detail-layout">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="detail-img" />
        <div className="ingredients-box">
          <h3>Ingredients & Measurements</h3>
          <ul>
            {cleanIngredients.map((item, idx) => (
              <li key={idx}><strong>{item.ingredient}</strong> {item.measure}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="instructions-section">
        <h3>Preparation Steps</h3>
        <p className="instructions-text">{meal.strInstructions}</p>
      </div>
    </div>
  );
};

export default MealDetail;