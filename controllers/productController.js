import Product from "../models/Product.js";
import Category from "../models/Category.js";

// GET /api/products  -> 200
export async function getAll(req, res, next) {
  try {
    const products = await Product.find().populate("category", "name status");
    res.status(200).json({ count: products.length, data: products });
  } catch (err) {
    next(err);
  }
}

// GET /api/products/:id  -> 200 or 404
export async function getOne(req, res, next) {
  try {
    const product = await Product.findById(req.params.id).populate("category", "name status");
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ data: product });
  } catch (err) {
    next(err);
  }
}

// POST /api/products  -> 201, 400 (validation) or 404 (category does not exist)
export async function create(req, res, next) {
  try {
    const { category } = req.body;
    if (category && !(await Category.exists({ _id: category }))) {
      return res.status(404).json({ message: "Category not found" });
    }

    const product = await Product.create(req.body);
    res.status(201).json({ data: product });
  } catch (err) {
    next(err); // ValidationError / CastError -> 400 in errorHandler
  }
}

// PUT /api/products/:id  -> 200, 400 or 404
export async function update(req, res, next) {
  try {
    const { category } = req.body;
    if (category && !(await Category.exists({ _id: category }))) {
      return res.status(404).json({ message: "Category not found" });
    }

    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after", // return the updated document, not the old one
      runValidators: true, // apply schema rules (required, enum, min) on update too
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ data: product });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/products/:id  -> 200 or 404
export async function remove(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted", data: product });
  } catch (err) {
    next(err);
  }
}
