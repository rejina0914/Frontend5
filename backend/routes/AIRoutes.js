const express = require("express");

const router = express.Router();

const { getAICoaching } = require("../controllers/aicontrollers");
const authMiddleware = require("../middleware/auth");

router.post("/coach", authMiddleware, getAICoaching);

module.exports = router;