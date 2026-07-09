const db = require("../config/db");

// Get Logged-in User Profile
exports.getProfile = (req, res) => {

    const email = req.user.email;

    const sql = `
        SELECT
        full_name,
        email,
        department,
        graduation_year,
        role
        FROM users
        WHERE email = ?
    `;

    db.query(sql, [email], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(result[0]);

    });

};