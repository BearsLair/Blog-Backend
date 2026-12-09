import { body } from "express-validator";

const validatePost = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 150 })
    .withMessage("Title must be 150 characters or less"),

  body("text")
    .trim()
    .notEmpty()
    .withMessage("Post content cannot be empty")
    .isLength({ max: 50000 })
    .withMessage("Post content cannot exceed 50,000 characters"),
];

export default validatePost;
