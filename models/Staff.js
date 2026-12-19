import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Staff name is required"],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, "Staff age is required"],
      min: [18, "Staff must be at least 18"],
    },
    residence: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: {
        values: ["manager", "cashier", "sales", "storekeeper"],
        message: "Role must be manager, cashier, sales or storekeeper",
      },
      default: "sales",
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
    collection: "staff", // use the existing "staff" collection (Mongoose would otherwise pick "staffs")
  }
);

const Staff = mongoose.model("Staff", staffSchema);

export default Staff;
