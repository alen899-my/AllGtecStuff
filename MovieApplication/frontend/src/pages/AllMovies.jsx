import React, { useState, useEffect } from "react";

const AllMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const LoadMovies = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/movies/");
      const data = await res.json();
      setMovies(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching movies:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    LoadMovies();
  }, []);

  if (loading) return <p>Loading movies...</p>;

  return (
    <div className="container" style={{ padding: "20px" }}>
      <h2>Movies</h2>
      <div
        className="sec_container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {movies.map((movie) => (
          <div
            className="card"
            key={movie.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              overflow: "hidden",
              height: "320px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              src={movie.image_url}
              alt={movie.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "10px", flex: "1" }}>
              <h3 style={{ fontSize: "16px", margin: "0 0 8px" }}>
                {movie.title}
              </h3>
              <p style={{ margin: "0 0 4px" }}>
                Release: {movie.release_date}
              </p>
              <p style={{ margin: 0 }}>
                Rating: {movie.rating}% ({movie.rating_star} ⭐)
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={LoadMovies}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Fetch
      </button>
    </div>
  );
};

export default AllMovies;
