const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 50,
    },
    userEmail: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 100,
    },
    password: {
      type: String,
      required: true,
      select: false, // Don't return password by default
    },
    role: {
      type: String,
      required: true,
      enum: ["admin", "vendor"], // Only allow these two roles
      default: "vendor", // New signups are vendors by default
    },
    isActive: {
      type: Boolean,
      default: true, // Admin can "deactivate" a vendor if they break rules
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
