const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const SECRET = "your_j  wt_secret_key";
const User = require("../models/userModel");

const register = async (req, res, next) => {
  try {
    const { userEmail, username, password, passwordConfirm, role, adminCode } =
      req.body;

    if (password !== passwordConfirm) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existingUser = await User.findOne({
      $or: [{ userEmail }, { username }],
    });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email or username already exists" });
    }

    let finalRole = "vendor";
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    if (role === "admin" && adminCode === "some password from env") {
      finalRole = "admin";
    }

    const user = await User.create({
      userEmail,
      username,
      password: hashedPassword,
      role: finalRole,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        email: user.userEmail,
        username: user.username,
        role: user.role,
        id: user._id,
      },
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { identifier, password } = req.body;

    const user = await User.findOne({
      $or: [{ userEmail: identifier }, { username: identifier }],
    }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, SECRET, {
      expiresIn: "12h",
    });
    res
      .status(200)
      .json({ message: `Login successful as ${user.role}`, token });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

exports.register = register;
exports.login = login;
