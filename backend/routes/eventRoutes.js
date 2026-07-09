const express = require("express");
const router = express.Router();

const eventController = require("../controllers/eventController");
const { verifyToken } = require("../middleware/authMiddleware");


// Create Event
router.post("/", verifyToken, eventController.createEvent);

// Get All Events
router.get("/", verifyToken, eventController.getAllEvents);

// Get Event By ID
router.get("/:id", verifyToken, eventController.getEventById);

// Update Event
router.put("/:id", verifyToken, eventController.updateEvent);

// Delete Event
router.delete("/:id", verifyToken, eventController.deleteEvent);

module.exports = router;