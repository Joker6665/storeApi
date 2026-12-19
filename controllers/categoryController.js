import Category from "../models/Category.js";

// GET /api/categories  -> 200
export async function getAll(req, res, next) {
  try {
    const categories = await Category.find();
    res.status(200).json({ count: categories.length, data: categories });
  } catch (err) {
    next(err);
  }
}

// GET /api/categories/:id  -> 200 or 404
export async function getOne(req, res, next) {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.status(200).json({ data: category });
  } catch (err) {
    next(err);
  }
}

// POST /api/categories  -> 201 or 400
export async function create(req, res, next) {
  try {
    const category = await Category.create(req.body);
    res.status(201).json({ data: category });
  } catch (err) {
    next(err);
  }
}
