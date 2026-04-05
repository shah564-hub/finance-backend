const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const recordController = require("../controllers/recordController");

router.post("/", auth, role("admin", "analyst"), recordController.createRecord);
router.get("/", auth, recordController.getRecords);
router.delete("/:id", auth, role("admin"), recordController.deleteRecord);

module.exports = router;
router.put("/:id", auth, recordController.updateRecord);