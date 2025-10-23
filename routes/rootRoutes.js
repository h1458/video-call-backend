const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("✅ WebRTC Signaling Server is running...");
});

module.exports = router;
