import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "2003",
    database: "test"
});

app.use(express.json());
app.use(cors());

// Home route
app.get("/", (req, res) => {
    res.json("hello this is backend");
});

// Get all books
app.get("/books", (req, res) => {
    const q = "SELECT * FROM book";
    db.query(q, (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json("Database error");
        }
        return res.json(data);
    });
});

// Add a new book
app.post("/books", (req, res) => {
    const q = "INSERT INTO book (title, description, cover, price) VALUES (?, ?, ?, ?)";
    const values = [
        req.body.title,
        req.body.description,
        req.body.cover,
        req.body.price
    ];

    db.query(q, values, (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json("Database error");
        }
        return res.json("Book has been created successfully");
    });
});

// Delete a book
app.delete("/books/:id", (req, res) => {
    const bookID = req.params.id;
    const q = "DELETE FROM book WHERE id = ?";

    db.query(q, [bookID], (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json("Database error");
        }
        return res.json("Book has been deleted successfully");
    });
});

// ✅ Update a book
app.put("/books/:id", (req, res) => {
    const bookID = req.params.id;
    const q = "UPDATE book SET title = ?, description = ?, cover = ?, price = ? WHERE id = ?";

    const values = [
        req.body.title,
        req.body.description,
        req.body.cover,
        req.body.price
    ];

    db.query(q, [...values, bookID], (err, data) => {
        if (err) {
            console.error(err);
            return res.status(500).json("Database error");
        }
        return res.json("Book has been updated successfully");
    });
});

// Start server
app.listen(8800, () => {
    console.log("Connect to backend 122");
});
