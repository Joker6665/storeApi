import Staff from "../models/Staff.js";

// GET /api/staff  -> 200
export async function getAll(req, res, next) {
  try {
    const staff = await Staff.find();
    res.status(200).json({ count: staff.length, data: staff });
  } catch (err) {
    next(err);
  }
}

// GET /api/staff/:id  -> 200 or 404
export async function getOne(req, res, next) {
  try {
    const member = await Staff.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ message: "Staff member not found" });
    }
    res.status(200).json({ data: member });
  } catch (err) {
    next(err);
  }
}

// POST /api/staff  -> 201 or 400
export async function create(req, res, next) {
  try {
    const member = await Staff.create(req.body);
    res.status(201).json({ data: member });
  } catch (err) {
    next(err);
  }
}
