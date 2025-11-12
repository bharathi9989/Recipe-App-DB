import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Recipe title is required"],
    },
    ingredients: {
      type: [String],
      required: [true, "Recipe ingredient is required"],
    },
    instruction: {
      type: String,
      required: [true, "Recipe instruction is required"],
    },
  },
  {
    timestamps: true,
  }
);

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;
