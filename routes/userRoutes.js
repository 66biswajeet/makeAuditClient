const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");
const restrictTo = require("../middlewares/restrictTo");

router.use(authMiddleware); // Apply authentication middleware to all routes in this router
router.get("/myprofile", userController.getUser);
router.get("/all", restrictTo("admin"), userController.getAllUsers);

module.exports = router;
