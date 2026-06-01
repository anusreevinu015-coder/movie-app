import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MovieList() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  return (
    <div style={styles.page}>
      <h1>
  <span role="img" aria-label="movies">🎬</span> Movie Explorer
</h1>

      <div style={styles.grid}>
        {movies.map(movie => (
          <div
  key={movie.id}
  className="card"
  style={styles.card}
  onClick={() => navigate(`/movie/${movie.id}`)}
>
          
            <div>
  <span role="img" aria-label="poster">🎥</span>
</div>

            <div style={styles.content}>
              <h3 style={styles.movieTitle}>{movie.title}</h3>

              <p style={styles.tagline}>
                {movie.tagline ? movie.tagline : "No tagline available"}
              </p>

              <span role="img" aria-label="rating">⭐</span> {movie.vote_average}/10
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#141414",
    minHeight: "100vh",
    padding: "20px",
    color: "white",
    fontFamily: "Arial"
  },

  title: {
    textAlign: "center",
    fontSize: "28px",
    marginBottom: "20px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px"
  },

  card: {
    backgroundColor: "#1f1f1f",
    borderRadius: "10px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s"
  },

  poster: {
    height: "120px",
    backgroundColor: "#333",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "40px"
  },

  content: {
    padding: "10px"
  },

  movieTitle: {
    fontSize: "16px",
    margin: "5px 0"
  },

  tagline: {
    fontSize: "12px",
    color: "#aaa",
    height: "30px",
    overflow: "hidden"
  },

  rating: {
    marginTop: "8px",
    fontSize: "14px",
    color: "#f5c518"
  }
};