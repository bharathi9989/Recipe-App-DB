import Recipe from "../models/recipeModel.js";

// CREATE RECIPE

export const createRecipe = async (req, res) => {
  console.log(req.body);
  try {
    const recipe = await Recipe.create(req.body);
    res.status(201).json({
      success: true,
      data: recipe,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// GET ALL RECIPE

export const getAllRecipe = async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.status(201).json({
      success: true,
      count: recipes.length,
      data: recipes,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ Get Recipe by ID

export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe Not Found",
      });
    }
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// UPDATE RECIPE

export const updateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json({
      success: true,
      data: recipe,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// DELETE RECIPE

export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);
    res.status(200).json({
      success: true,
      message: "Recipe deleted successfully",
    });
  } catch (err) {
    res.status(401).json({
      success: false,
      message: err.message,
    });
  }
};
