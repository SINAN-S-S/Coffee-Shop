import mongoose from "mongoose";

const addCategory = new mongoose.Schema({
  name: { type: String, required: true },
  discription: { type: String, required: true }
});

export const addCategoryModel = mongoose.model("AddCategory", addCategory);