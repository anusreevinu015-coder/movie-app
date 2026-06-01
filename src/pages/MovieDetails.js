import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${id}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <div style={{ color: "white" }}>Loading...</div>;

  return (
    <div style={{ background: "#141414", color: "white", minHeight: "100vh", padding: "20px" }}>
      <h1>{movie.title}</h1>

      <p><b>Overview:</b> {movie.overview}</p>
      <p><b>Release Date:</b> {movie.release_date}</p>
      <p><b>Runtime:</b> {movie.runtime} min</p>
      <p><b>Rating:</b> {movie.vote_average}/10</p>
      <p><b>Tagline:</b> {movie.tagline}</p>

      <button onClick={() => navigate("/")}>
        ⬅ Back to Movies
      </button>
    </div>
  );
}