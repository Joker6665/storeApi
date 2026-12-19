import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
    condition: {
      type: String,
      enum: {
        values: ["new", "used", "refurbished"],
        message: "Condition must be new, used or refurbished",
      },
      default: "new",
    },
    category: {
      type: mongoose.Schema.Types.ObjectId, // link to a Category document
      ref: "Category",
      required: [true, "Product category is required"],
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
