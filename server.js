const express = require("express");
require("dotenv").config();
const cors = require("cors");
const {sequelize, connectDB}= require("./config/db");
const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/users", require("./routes/userRoutes"));


// Home Route
app.get("/", (req, res) => {
  res.send("User Management API Running...");
});


// Database Sync


const startServer = async () => {
  await connectDB();
  await sequelize.sync();
  console.log("✅ Database Synced");

  app.listen(process.env.PORT, () => {
    console.log(`🚀 Server running on port ${process.env.PORT}`);
  });
}

startServer();