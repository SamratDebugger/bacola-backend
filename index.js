import express from "express";
import dotenv from "dotenv";
import { connectToMongoDB } from "./lib/db.js";

dotenv.config();

const app = express();
const port = process.env.PORT;

connectToMongoDB();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
