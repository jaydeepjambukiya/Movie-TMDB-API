import React from "react";
import "../css/Categories.css";

const Categories = () => {
  const categoryList = [
    "Action",
    "Comedy",
    "Horror",
    "Romance",
    "Sci-Fi",
    "Drama",
    "Crime",
    "Thriller",
    "Adventure",
  ];

  return (
    <div className="categories-page">
      <h1 className="page-title">Movie Categories</h1>

      <div className="categories-grid">
        {categoryList.map((cat) => (
          <div key={cat} className="category-card">
            {cat}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
