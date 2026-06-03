const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// Register User
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      username,
      email,
      password: hashedPassword
    });

    await user.save();

    res.json({
      message: "User Registered Successfully"
    });

  } catch (error) {
    res.status(500).json(error);
  }
});

// Follow User
router.put("/follow/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    user.followers.push(req.body.followerId);

    await user.save();

    res.json({
      message: "User Followed",
      followers: user.followers.length
    });

  } catch (err) {
    res.status(500).json(err);
  }
});
router.get("/all", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});
module.exports = router;