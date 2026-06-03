const express = require("express");
const Post = require("../models/Post");

const router = express.Router();

router.post("/create", async (req, res) => {
  try {
    const post = new Post(req.body);
    await post.save();

    res.json({
      message: "Post Created Successfully"
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/all", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

router.put("/like/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    post.likes += 1;

    await post.save();

    res.json({
      message: "Post Liked",
      likes: post.likes
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.put("/comment/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    post.comments.push({
      text: req.body.text
    });

    await post.save();

    res.json({
      message: "Comment Added",
      comments: post.comments
    });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;