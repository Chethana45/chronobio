const express = require("express");
const router = express.Router();

const { addLog } = require("../controllers/logController");
const verifyToken = require("../middleware/authMiddleware");

// ensure user is authenticated before logging
router.post("/log", verifyToken, addLog);

module.exports = router;