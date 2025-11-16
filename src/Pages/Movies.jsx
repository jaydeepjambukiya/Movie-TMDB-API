import React, { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import "../css/Movies.css";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [category, setCategory] = useState("all");

  // Categories List
  const categories = [
    "all",
    "action",
    "comedy",
    "horror",
    "sci-fi",
    "romance",
    "thriller",
  ];

  const fetchMovies = async () => {
    try {
      const query = category === "all" ? "avengers" : category;

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=8f23fa0d&s=${query}`
      );

      const data = await response.json();
      setMovies(data.Search || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, [category]);

  return (
    <div className="movies-page">

      {/* Title */}
      <h1 className="movies-title">All Movies</h1>

      {/* Category Buttons */}
      <div className="category-container">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${cat === category ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Movies List */}
      <MovieList movies={movies} />
    </div>
  );
};

export default Movies;
