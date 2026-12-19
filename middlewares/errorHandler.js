// Route not found -> 404
export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Central error handler. Express calls it when a controller passes an error to next(err).
// It must have 4 parameters so Express knows it is an error handler.
export function errorHandler(err, req, res, next) {
  // Schema validation failed (missing required field, wrong enum value, min, ...)
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: "Validation failed", errors });
  }

  // A value could not be converted to the schema type (e.g. price: "abc")
  if (err.name === "CastError") {
    return res.status(400).json({ message: `Invalid value for ${err.path}` });
  }

  // Unique index violated (e.g. two categories with the same name)
  if (err.code === 11000) {
    return res.status(400).json({ message: "Duplicate value", fields: err.keyValue });
  }

  // Body is not valid JSON
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body" });
  }

  console.error(err);
  res.status(500).json({ message: "Server error" });
}
