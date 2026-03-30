//authentication middleware to protect routes
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");
const SECRET = "your_j  wt_secret_key";

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, SECRET);
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return res.status(401).json({ message: "User not found" });
    }
    if (!currentUser.isActive) {
      return res
        .status(403)
        .json({ message: "This account has been deactivated." });
    }
    req.user = currentUser;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;
