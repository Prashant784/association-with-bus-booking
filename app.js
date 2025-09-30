const express = require("express");
const bodyParser = require("body-parser");
const { sequelize } = require("./models");

const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();
app.use(bodyParser.json());

app.use("/users", userRoutes);
app.use("/buses", busRoutes);
app.use("/bookings", bookingRoutes);

sequelize.authenticate()
  .then(() => console.log(" DB connected"))
  .catch(err => console.log(" DB error:", err));

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
