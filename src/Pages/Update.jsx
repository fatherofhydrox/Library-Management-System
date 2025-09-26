import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function Update() {
  const [book, setBook] = useState({
    title: "",
    description: "",
    cover: "",
    price: ""
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    // Fetch the existing book details
    const fetchBook = async () => {
      try {
        const res = await axios.get("http://localhost:8800/books");
        const currentBook = res.data.find((b) => b.id === parseInt(id));
        if (currentBook) {
          setBook(currentBook);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchBook();
  }, [id]);

  const handleChange = (e) => {
    setBook((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put("http://localhost:8800/books/" + id, book);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="form">
      <h1>Update Book</h1>
      <form onSubmit={handleSubmit}>
        
        <input
          type="text"
          name="title"
          value={book.title}
          placeholder="Title"
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          value={book.description}
          placeholder="Description"
          onChange={handleChange}
        />
        <input
          type="text"
          name="cover"
          value={book.cover}
          placeholder="Cover URL"
          onChange={handleChange}
        />
        <input
          type="number"
          name="price"
          value={book.price}
          placeholder="Price"
          onChange={handleChange}
        />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default Update;
