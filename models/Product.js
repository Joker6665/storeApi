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
    category: {
      type: String,
      required: [true, "Product category is required"],
      lowercase: true, // "Phones" is saved as "phones"
      trim: true,
      enum: {
        values: ["phones", "laptops", "headphones", "speakers", "accessories"],
        message: "Category must be phones, laptops, headphones, speakers or accessories",
      },
    },
    condition: {
      type: String,
      enum: {
        values: ["new", "used", "refurbished"],
        message: "Condition must be new, used or refurbished",
      },
      default: "new",
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
    collection: "Products", // use the existing "Products" collection (Mongoose would otherwise pick "products")
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
