import mongoose from "mongoose";

// Runs before any controller on a route with :id.
// If the id is not a valid MongoDB ObjectId, stop here with 400.
export function validateId(req, res, next) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: `Invalid id: ${id}` });
  }

  next();
}
