import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import recipeRouter from "./Routes/recipeRoutes.js";

const app = express();
dotenv.config();

const PORT = process.env.port || 3000;

// Middleware
app.use(express.json());

// Routes

app.use("/api/recipes", recipeRouter);

app.get("/", (req, res) => {
  res.send("Welcome to Recipe DB CRUD function!");
});

app.listen(PORT, () => {
  console.log(`Application running at ${PORT}`);
  connectDB();
});
