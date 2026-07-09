const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {
  const authHeader = req.header("Authorization");

  // ❌ No token sent
  if (!authHeader) {
    return res.status(401).json({
      message: "Access Denied. No Token Provided."
    });
  }

  // Format: "Bearer token"
  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token format is invalid"
    });
  }

  try {
    // ✅ IMPORTANT: must match login secret
    const verified = jwt.verify(token, "secretkey");

    req.user = verified; // store user data in request
    next(); // allow access to route
  } catch (err) {
    return res.status(400).json({
      message: "Invalid Token"
    });
  }
};