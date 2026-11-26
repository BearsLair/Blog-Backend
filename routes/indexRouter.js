import { Router } from "express";
const indexRouter = Router();

import { postCreation } from "../controllers/blogControllers.js";

// Get all posts
indexRouter.get("/api", (req, res) => {
  res.json({ message: "hello world!" });
});

// Login

// Log out ???

// Get single post and it's comments

// Create post
indexRouter.post("/api/posts", postCreation);

// Edit post

// Delete post

// Create comment

// Edit comment

// Delete comment

// Admin: Remove user (and their posts/comments)

export default indexRouter;
