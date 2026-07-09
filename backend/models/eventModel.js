const db = require("../config/db");

// CREATE EVENT
exports.createEvent = (event, callback) => {
  const sql =
    "INSERT INTO events (title, description, event_date, location) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [event.title, event.description, event.event_date, event.location],
    callback
  );
};

// GET ALL EVENTS
exports.getAllEvents = (callback) => {
  db.query("SELECT * FROM events", callback);
};

// GET EVENT BY ID
exports.getEventById = (id, callback) => {
  db.query("SELECT * FROM events WHERE id = ?", [id], callback);
};

// UPDATE EVENT
exports.updateEvent = (id, event, callback) => {
  const sql =
    "UPDATE events SET title=?, description=?, event_date=?, location=? WHERE id=?";

  db.query(
    sql,
    [event.title, event.description, event.event_date, event.location, id],
    callback
  );
};

// DELETE EVENT
exports.deleteEvent = (id, callback) => {
  db.query("DELETE FROM events WHERE id = ?", [id], callback);
};