console.log("EMAIL REMINDER FILE LOADED");

const cron = require("node-cron");
const nodemailer = require("nodemailer");
const db = require("../config/db");

// ⭐ STEP 1: Gmail Transport Setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "logeshwaril53@gmail.com",        // 👉 replace with your Gmail
    pass: "ayqwyitddhzeswex"      // 👉 replace with App Password (NO spaces)
  }
});

// ⭐ STEP 2: Weekly Email Function
const sendEmails = () => {
  console.log("Checking users...");

  const sql = "SELECT email FROM users";

  db.query(sql, (err, results) => {
    if (err) {
      console.log("Database error:", err);
      return;
    }

    if (!results.length) {
      console.log("No users found");
      return;
    }

    results.forEach((user) => {
      const mailOptions = {
        from: "yourgmail@gmail.com",
        to: user.email,
        subject: "Alumni Weekly Update",
        text: "Hello! This is your weekly alumni reminder to update your profile."
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.log("Email error:", error);
        } else {
          console.log("Email sent to:", user.email);
        }
      });
    });
  });
};

// ⭐ STEP 3: Schedule (Every 7 days / Monday 9 AM)
cron.schedule("0 9 * * 1", () => {
  console.log("Running weekly email reminder...");
  sendEmails();
});

// ⭐ OPTIONAL: Run once immediately for testing
sendEmails();