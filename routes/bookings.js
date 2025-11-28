const express = require("express");
const router = express.Router();
const SM8 = require("../services/servicem8");

router.get("/", async (req, res) => {
  const data = await SM8.getBookings();
  res.json(data);
});

router.get("/:id", async (req, res) => {
  const data = await SM8.getBooking(req.params.id);
  res.json(data);
});

router.get("/:id/attachments", async (req, res) => {
  const data = await SM8.getAttachments(req.params.id);
  res.json(data);
});

module.exports = router;
