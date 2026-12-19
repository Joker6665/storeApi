import Product from "../models/Product.js";

// fields the client may sort by (put "-" in front for descending, e.g. ?sort=-price)
const SORT_FIELDS = ["name", "price", "stock", "createdAt"];

// GET /api/products  -> 200 (or 400 for a bad query string)
//   ?category=phones   filter by category
//   ?sort=price        sort ascending (?sort=-price for descending)
//   ?limit=5           return at most 5 products
// With no query string it returns every product, as before.
export async function getAll(req, res, next) {
  try {
    const { category, sort, limit } = req.query;

    // 1. Filter
    const filter = {};
    if (category !== undefined) {
      if (typeof category !== "string") {
        return res.status(400).json({ message: "category must be a single value" });
      }
      filter.category = category.trim().toLowerCase();
    }

    let query = Product.find(filter);

    // 2. Sort
    if (sort !== undefined) {
      const field = typeof sort === "string" ? sort.replace(/^-/, "") : "";
      if (!SORT_FIELDS.includes(field)) {
        return res.status(400).json({ message: `sort must be one of: ${SORT_FIELDS.join(", ")} (add - for descending)` });
      }
      query = query.sort(sort); // "price" = ascending, "-price" = descending
    }

    // 3. Limit
    if (limit !== undefined) {
      const n = Number(limit);
      if (!Number.isInteger(n) || n < 1) {
        return res.status(400).json({ message: "limit must be a positive whole number" });
      }
      query = query.limit(n);
    }

    const products = await query; // the query only runs here
    res.status(200).json({ count: products.length, data: products });
  } catch (err) {
    next(err);
  }
}

// GET /api/products/:id  -> 200 or 404
export async function getOne(req, res, next) {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ data: product });
  } catch (err) {
    next(err);
  }
}

// POST /api/products  -> 201 or 400
export async function create(req, res, next) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ data: product });
  } catch (err) {
    next(err); // ValidationError / CastError -> 400 in errorHandler
  }
}

// PUT /api/products/:id  -> 200, 400 or 404
export async function update(req, res, next) {
  try {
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
