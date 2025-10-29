import React, { useState, useEffect } from "react";

const AllBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const LoadBooks = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/books/");
      const data = await res.json();
      setBooks(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching books:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    LoadBooks();
  }, []);

  if (loading) return <p>Loading books...</p>;

  return (
    <div className="books_container" style={{ padding: "20px" }}>
      <h2>All Books</h2>
      <div
        className="container_two"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {books.map((book) => (
          <div
            className="bookcard"
            key={book.id}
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
              src={book.img_url}
              alt={book.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "10px", flex: "1" }}>
              <h3 style={{ fontSize: "16px", margin: "0 0 8px" }}>
                {book.title}
              </h3>
              <p style={{ margin: "0 0 4px" }}>Price: ${book.price}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={LoadBooks}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#28a745",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Fetch Books
      </button>
    </div>
  );
};

export default AllBooks;
