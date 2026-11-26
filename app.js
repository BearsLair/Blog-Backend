import express from "express";
const app = express();

import indexRouter from "./routes/indexRouter.js";

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/", indexRouter);

app.listen(3000, () => {
  console.log("Now listening on port 3000.");
});
