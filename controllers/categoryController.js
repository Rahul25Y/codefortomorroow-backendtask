const mongoose = require("mongoose");
const Category = require("../models/Category");
const { successResponse, errorResponse } = require("../utils/responceHandler");

exports.addCategory = async (req, res) => {
  try {
    const { categoryName } = req.body;
    if (!categoryName) {
      return errorResponse(res, 400, "Category name is required");
    }
    const existing = await Category.findOne({ categoryName });
    if (existing) return errorResponse(res, 400, "Category already exists, please choose another name");
    const category = await Category.create({ categoryName });
    successResponse(res, 201, "Category added successfully", { categoryId: category._id });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, "Something went wrong, Failed to add category", error);
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    successResponse(res, 200, "Categories fetched successfully", categories);
  } catch (error) {
    errorResponse(res, 500, "Something went wrong, Failed to fetch categories", error);
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { categoryName } = req.body;
    if (!mongoose.isValidObjectId(categoryId)) {
      return errorResponse(res, 400, "Invalid category ID");
    }
    const category = await Category.findById(categoryId);
    if (!category) return errorResponse(res, 404, "Category not found");
    category.categoryName = categoryName;
    await category.save();
    successResponse(res, 200, "Category updated successfully", { categoryId: category._id });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, "Something went wrong, Failed to update category", error);
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!mongoose.isValidObjectId(categoryId)) {
      return errorResponse(res, 400, "Invalid category ID");
    }
    const category = await Category.findByIdAndDelete(categoryId);
    if (!category) return errorResponse(res, 404, "Category not found");
    successResponse(res, 200, "Category deleted successfully", { categoryId: category._id });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, "Something went wrong, Failed to delete category", error);
  }
};
