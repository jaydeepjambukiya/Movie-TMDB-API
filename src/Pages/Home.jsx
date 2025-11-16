import React, { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import "../css/Home.css";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("batman"); // default
  const [loading, setLoading] = useState(false);

  const fetchMovies = async (query) => {
    try {
      setLoading(true);
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=8f23fa0d&s=${query}`
      );
      const data = await response.json();
      setMovies(data.Search || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies("batman"); // default movies
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") fetchMovies(search);
  };

  return (
    <div className="homepage">
      <h1 className="title">🎬 Trending & Search Movies</h1>

      {/* 🔍 Search Bar */}
      <form className="search-box" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {/* Loading */}
      {loading && <p className="loading">Loading...</p>}

      {/* Movies List */}
      <MovieList movies={movies} />
    </div>
  );
};

export default Home;
