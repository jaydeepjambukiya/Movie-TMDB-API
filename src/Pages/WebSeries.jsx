import React, { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import "../css/WebSeries.css";

const WebSeries = () => {
  const [series, setSeries] = useState([]);
  const [category, setCategory] = useState("all");

  const categories = ["all", "marvel", "dc", "crime", "comedy", "drama"];

  const fetchSeries = async () => {
    try {
      const query = category === "all" ? "series" : category;

      const res = await fetch(
        `https://www.omdbapi.com/?apikey=8f23fa0d&s=${query}`
      );
      const data = await res.json();
      setSeries(data.Search || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchSeries();
  }, [category]);

  return (
    <div className="webseries-page">
      <h1 className="page-title">Web Series</h1>

      <div className="category-btns">
        {categories.map((c) => (
          <button
            key={c}
            className={c === category ? "active" : ""}
            onClick={() => setCategory(c)}
          >
            {c.toUpperCase()}
          </button>
        ))}
      </div>

      <MovieList movies={series} />
    </div>
  );
};

export default WebSeries;
