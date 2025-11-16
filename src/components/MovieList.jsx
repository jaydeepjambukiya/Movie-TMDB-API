import React from "react";
import MovieCard from "./MovieCard";
import "./MovieList.css";

const MovieList = ({ movies }) => {
  return (
    <div className="movie-list-container">
      <h2 className="section-title">🔥 Trending Movies</h2>

      <div className="movie-list">
        {movies.map((movie, index) => (
          <MovieCard key={`${movie.imdbID}-${index}`} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
