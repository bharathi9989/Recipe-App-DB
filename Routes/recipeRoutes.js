import { Router } from "express";
import {
  createRecipe,
  deleteRecipe,
  getAllRecipe,
  updateRecipe,
} from "../controllers/RecipeController.js";

const recipeRouter = Router();

recipeRouter.post("/", createRecipe);
recipeRouter.get("/", getAllRecipe);
recipeRouter.put("/:id", updateRecipe);
recipeRouter.delete("/", deleteRecipe);

export default recipeRouter;
