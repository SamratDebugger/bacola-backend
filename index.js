import express from "express";
import dotenv from "dotenv";
import { connectToMongoDB } from "./lib/db.js";
import userRouter from "./router/users.router.js";
import cors from "cors";

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(cors({ origin: ["http://localhost:5173"], credentials: true }));
app.use(express.json());

connectToMongoDB();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

//routes
app.use("/users", userRouter);
