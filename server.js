const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./models/db"); // MongoDB connection

const authRoute = require("./routes/auth");
const bookingsRoute = require("./routes/bookings");
const messagesRoute = require("./routes/messages");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoute);
app.use("/bookings", bookingsRoute);
app.use("/messages", messagesRoute);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("Backend running on port " + port));
