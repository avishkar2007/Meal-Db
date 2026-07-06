import React, { useState, useEffect } from 'react'; // Fixes 'useEffect is not defined'
import SearchBar from '../components/SearchBar';
import MealCard from '../components/Mealcard';

const Meals = () => {
  // 1. Component State initialization stays inside the function
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchType, setSearchType] = useState('name'); 
  const [searchTerm, setSearchTerm] = useState('Arrabiata');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [areas, setAreas] = useState([]);
  const [selectedArea, setSelectedArea] = useState('');

  // 2. Fetching category and area dropdown options on mount
  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list')
      .then(res => res.json())
      .then(data => {
        setCategories(data.meals || []);
        if(data.meals?.length) setSelectedCategory(data.meals[0].strCategory);
      });

    fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
      .then(res => res.json())
      .then(data => {
        setAreas(data.meals || []);
        if(data.meals?.length) setSelectedArea(data.meals[0].strArea);
      });
  }, []);

  // 3. Main API fetching useEffect block (Must be INSIDE the component function)
  useEffect(() => {
    let url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;
    
    if (searchType === 'letter') {
      url = `https://www.themealdb.com/api/json/v1/1/search.php?f=${searchTerm.trim() || 'a'}`;
    } else if (searchType === 'category' && selectedCategory) {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`;
    } else if (searchType === 'area' && selectedArea) {
      url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${selectedArea}`;
    }

    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.meals && Array.isArray(data.meals)) {
          setMeals(data.meals);
        } else {
          setMeals([]); 
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        setMeals([]); 
        setLoading(false);
      });
  }, [searchType, searchTerm, selectedCategory, selectedArea]); // Now successfully tracks component state variables

  // 4. Return statement for UI rendering
  return (
    <div className="meals-page">
      <h2>Explore Recipes</h2>
      
      <SearchBar 
        searchTerm={searchTerm} setSearchTerm={setSearchTerm}
        searchType={searchType} setSearchType={setSearchType}
        categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory}
        areas={areas} selectedArea={selectedArea} setSelectedArea={setSelectedArea}
      />

      {loading ? (
        <div className="loader">Loading meals...</div>
      ) : (
        <div className="meals-grid">
          {meals && meals.length > 0 ? (
            meals.map(meal => <MealCard key={meal.idMeal} meal={meal} />)
          ) : (
            <p className="no-results">No meals found matching criteria.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Meals;