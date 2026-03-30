const User = require("../models/userModel");

const getUser = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.user.userEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User data retrieved successfully", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const filter = {};
    if (req.query.role) {
      filter.role = req.query.role;
    }

    const users = await User.find(filter);

    res
      .status(200)
      .json({ message: "Users data retrieved successfully", users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getUser = getUser;
exports.getAllUsers = getAllUsers;
