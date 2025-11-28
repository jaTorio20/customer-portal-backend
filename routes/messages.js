const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

router.get("/:bookingId", async (req, res) => {
  const messages = await Message.find({ bookingId: req.params.bookingId });
  res.json(messages);
});

router.post("/:bookingId", async (req, res) => {
  const { message } = req.body;
  const msg = await Message.create({
    bookingId: req.params.bookingId,
    message
  });
  res.json(msg);
});

module.exports = router;
