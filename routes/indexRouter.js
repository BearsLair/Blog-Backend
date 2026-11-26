import { Router } from "express";
const indexRouter = Router();

import {
  postCreation,
  commentCreation,
} from "../controllers/blogControllers.js";

// Create users

// Get all posts
indexRouter.get("/api", (req, res) => {
  res.json({ message: "hello world!" });
});

// Login

// Log out??? Client-side???

// Get single post and it's comments

// Create post
indexRouter.post("/api/posts", postCreation);

// Edit post

// Delete post

// Create comment
indexRouter.post("/api/comments", commentCreation);

// Edit comment

// Delete comment

// Admin: Remove user (and their posts/comments)

export default indexRouter;
