const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const recordController = require("../controllers/recordController");

// 🔴 Create → Admin & Analyst
router.post("/", auth, role("admin", "analyst"), recordController.createRecord);

// 🟡 Read → All logged-in users
router.get("/", auth, recordController.getRecords);

// 🔴 Update → Admin & Analyst
router.put("/:id", auth, role("admin", "analyst"), recordController.updateRecord);

// 🔴 Delete → Admin only
router.delete("/:id", auth, role("admin"), recordController.deleteRecord);

module.exports = router;