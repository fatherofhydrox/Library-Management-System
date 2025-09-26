import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // import navigate

function Add() {
    const [book, setBook] = useState({
        id: "",
        title: "",
        description: "",
        cover: "",
        price: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setBook(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:8800/books", book); // send state, not component
            navigate("/"); // redirect to homepage after adding
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div>
            <div className="form">
                <h1>Add a New Book</h1>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="id" placeholder="id" onChange={handleChange} />
                    <input type="text" name="title" placeholder="title" onChange={handleChange} />
                    <input type="text" name="description" placeholder="description" onChange={handleChange} />
                    <input type="text" name="cover" placeholder="cover" onChange={handleChange} />
                    <input type="number" name="price" placeholder="price" onChange={handleChange} />
                    <button type="submit">Add Book</button>
                </form>
            </div>
        </div>
    );
}

export default Add;
