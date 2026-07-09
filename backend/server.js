const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ================= DATABASE CONNECTION =================
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Root@123",
    database: "alumni_platform"
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("MySQL Connected");
    }
});

// ================= AUTH ROUTES =================
app.use("/api/auth", authRoutes);

// ================= GET ALL EVENTS =================
app.get("/events", (req, res) => {

    const sql = "SELECT * FROM events ORDER BY id DESC";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error fetching events"
            });
        }

        res.json(results);
    });
});

// ================= GET SINGLE EVENT =================
app.get("/events/:id", (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM events WHERE id = ?";

    db.query(sql, [id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error fetching event"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        res.json(results[0]);
    });
});

// ================= CREATE EVENT =================
app.post("/events", (req, res) => {

   const {
    title,
    description,
    event_date,
    event_time,
    location
} = req.body;
    if (
!title ||
!description ||
!event_date ||
!event_time ||
!location
){
        return res.status(400).json({
            message: "All fields required"
        });
    }

    const sql = `
        INSERT INTO events
(title,description,event_date,event_time,location)
VALUES (?,?,?,?,?)
    `;

    db.query(sql,[
title,
description,
event_date,
event_time,
location
], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Error saving event"
            });
        }

        res.json({
            message: "Event created successfully",
            id: result.insertId
        });
    });
});

// ================= UPDATE EVENT =================
app.put("/events/:id", (req, res) => {

    const id = req.params.id;

    const { title, description, event_date, location } = req.body;

    if (!title || !description || !event_date || !location) {
        return res.status(400).json({
            message: "All fields required"
        });
    }

    const sql = `
        UPDATE events
        SET title = ?, description = ?, event_date = ?, location = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [title, description, event_date, location, id],
        (err) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Error updating event"
                });
            }

            res.json({
                message: "Event updated successfully"
            });
        }
    );
});

// ================= DELETE EVENT =================
app.delete("/events/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM events WHERE id = ?";

    db.query(sql, [id], (err) => {

        if (err) {
            return res.status(500).json({
                message: "Error deleting event"
            });
        }

        res.json({
            message: "Event deleted successfully"
        });
    });
});

// ================= START SERVER =================
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});