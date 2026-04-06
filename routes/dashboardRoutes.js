const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  getDashboard,
  getCategories,
  getRecent,
} = require("../controllers/dashboardController");

router.get("/", authMiddleware, getDashboard);
router.get("/categories", authMiddleware, getCategories);
router.get("/recent", authMiddleware, getRecent);

module.exports = router;