const path = require("path");

// Show which file Node.js is loading
const modelPath = require.resolve("../models/eventModel");
console.log("MODEL PATH:", modelPath);

const Event = require("../models/eventModel");
console.log("EVENT MODEL:", Event);

// CREATE EVENT
exports.createEvent = (req, res) => {
  const event = req.body;

  Event.createEvent(event, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error creating event",
        error: err
      });
    }

    res.status(201).json({
      message: "Event Created Successfully",
      eventId: result.insertId
    });
  });
};

// GET ALL EVENTS
exports.getAllEvents = (req, res) => {
  Event.getAllEvents((err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching events",
        error: err
      });
    }

    res.json(result);
  });
};

// GET EVENT BY ID
exports.getEventById = (req, res) => {
  const id = req.params.id;

  Event.getEventById(id, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching event",
        error: err
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Event not found"
      });
    }

    res.json(result[0]);
  });
};

// UPDATE EVENT
exports.updateEvent = (req, res) => {
  const id = req.params.id;
  const event = req.body;

  Event.updateEvent(id, event, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error updating event",
        error: err
      });
    }

    res.json({
      message: "Event Updated Successfully"
    });
  });
};

// DELETE EVENT
exports.deleteEvent = (req, res) => {
  const id = req.params.id;

  Event.deleteEvent(id, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error deleting event",
        error: err
      });
    }

    res.json({
      message: "Event Deleted Successfully"
    });
  });
};