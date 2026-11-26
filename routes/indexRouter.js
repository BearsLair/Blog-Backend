import { Router } from "express";
const indexRouter = Router();

indexRouter.get("/api", (req, res) => {
  res.json({ message: "hello world!" });
});

export default indexRouter;
