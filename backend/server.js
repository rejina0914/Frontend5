const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const HabitRoutes = require("./routes/HabitRoutes");
const AuthRoutes = require("./routes/AuthRoutes");
const AIRoutes = require("./routes/AIRoutes");

console.log("AIRoutes:", AIRoutes);
console.log("AIRoutes type:", typeof AIRoutes);

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Running...");
});

app.use("/api/auth", AuthRoutes);
app.use("/api/habits", HabitRoutes);
app.use("/api/ai", AIRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server Running at http://localhost:${PORT}`);
});