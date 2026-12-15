import { Router } from "express";
const indexRouter = Router();
import registerValidators from "../validators/registerValidation.js";
import validatePost from "../validators/validatePost.js";
import validateComment from "../validators/validateComment.js";

import {
  postCreation,
  commentCreation,
  createUser,
  getAllPublishedPosts,
  logIn,
  singlePostAndComments,
  editPost,
  deletePost,
  editComment,
  deleteComment,
  blacklistUser,
  logoutUser,
} from "../controllers/blogControllers.js";

// TODO: User token authentication on routes
// Create users
indexRouter.post("/api/user", registerValidators, createUser);

// Get all posts
indexRouter.get("/api/posts/", getAllPublishedPosts);

// Login
indexRouter.post("/api/login", logIn);

// Logout
indexRouter.delete("/api/login", logoutUser);

// Log out??? Client-side??? Add to token to blacklist?

// Get single post and it's comments
indexRouter.get("/api/posts/:id", singlePostAndComments);

// Create post
indexRouter.post("/api/posts", validatePost, postCreation);

// Edit post
indexRouter.put("/api/posts", validatePost, editPost);

// Delete post
indexRouter.delete("/api/posts", deletePost);

// Create comment
indexRouter.post("/api/comments", validateComment, commentCreation);

// Edit comment
indexRouter.put("/api/comments", validateComment, editComment);

// Delete comment
indexRouter.delete("/api/comments", deleteComment);

// Admin: Blacklist user
indexRouter.put("/api/blacklist", blacklistUser);

export default indexRouter;
