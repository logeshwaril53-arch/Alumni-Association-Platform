const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// =========================
// REGISTER USER
// =========================
exports.register = (req, res) => {
    const { full_name, email, password } = req.body;

    if (!full_name || !email || !password) {
        return res.status(400).json({
            message: "All fields required"
        });
    }

    // Hash the password
    const hashedPassword = bcrypt.hashSync(password, 10);

    const sql = "INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)";

    db.query(sql, [full_name, email, hashedPassword], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }

        res.status(201).json({
            message: "User registered successfully"
        });
    });
};

// =========================
// LOGIN USER
// =========================
exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "All fields required"
        });
    }

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        const user = results[0];

        // ===== DEBUG =====
        console.log("Email Entered :", email);
        console.log("Password Entered :", password);
        console.log("Stored Hash :", user.password);

        const isMatch = bcrypt.compareSync(password, user.password);

        console.log("Password Match :", isMatch);
        // =================

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            "secretkey",
            {
                expiresIn: "1h"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });
    });
};