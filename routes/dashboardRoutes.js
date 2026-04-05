const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const { getSummary, getCategoryBreakdown, getRecent } = require("../controllers/dashboardController");

// Routes
router.get("/", auth, getSummary);
router.get("/categories", auth, getCategoryBreakdown);
router.get("/recent", auth, getRecent);

module.exports = router;