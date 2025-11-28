const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/login", async (req, res) => {
  const { email, phone } = req.body;

  const user = await User.findOne({ email, phone });
  if (!user) return res.status(401).json({ message: "Invalid login" });

  res.json({ message: "ok", user });
});

module.exports = router;
