const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files from public folder
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect("mongodb+srv://harshinivasiraju21_db_user:E3lpTOJbs5nnSIWB@cluster0.3hyrikj.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});