import mongoose from "mongoose";
const { Schema } = mongoose;

const todoSchema = new Schema({
  title: String,
  author: String,
});

export const todo = mongoose.models.Todo || mongoose.model("Todo", todoSchema);
