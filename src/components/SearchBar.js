import React from 'react';

const SearchBar = ({ 
  searchTerm, setSearchTerm, 
  searchType, setSearchType, 
  categories, selectedCategory, setSelectedCategory,
  areas, selectedArea, setSelectedArea 
}) => {
  return (
    <div className="search-bar-container">
      <div className="search-inputs">
        <select value={searchType} onChange={(e) => setSearchType(e.target.value)} className="select-dropdown">
          <option value="name">Search by Name</option>
          <option value="letter">Search by First Letter</option>
          <option value="category">Filter by Category</option>
          <option value="area">Filter by Area</option>
        </select>

        {searchType === 'name' && (
          <input type="text" placeholder="Enter meal name... (e.g., Arrabiata)" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="text-input" />
        )}
        {searchType === 'letter' && (
          <input type="text" maxLength="1" placeholder="Type a letter... (e.g., A)" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="text-input letter-input" />
        )}
        {searchType === 'category' && (
          <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="select-dropdown">
            {categories.map(cat => <option key={cat.strCategory} value={cat.strCategory}>{cat.strCategory}</option>)}
          </select>
        )}
        {searchType === 'area' && (
          <select value={selectedArea} onChange={(e) => setSelectedArea(e.target.value)} className="select-dropdown">
            {areas.map(a => <option key={a.strArea} value={a.strArea}>{a.strArea}</option>)}
          </select>
        )}
      </div>
    </div>
  );
};

export default SearchBar;