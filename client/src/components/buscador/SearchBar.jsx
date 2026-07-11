// SearchBar.jsx
import React from "react";
import "./SearchBar.css"

function SearchBar({ searchTerm, onSearchChange, placeholder }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder={placeholder || "Buscar..."}
        value={searchTerm}
        onChange={onSearchChange}
      />
    </div>
  );
}

export default SearchBar;
