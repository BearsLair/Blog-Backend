import { body } from "express-validator";

const validateComment = [
  body("text")
    .trim()
    .notEmpty()
    .withMessage("Comment cannot be empty")
    .isLength({ min: 1, max: 1500 })
    .withMessage("Comment must be between 1 and 1,500 characters"),
];

export default validateComment;
