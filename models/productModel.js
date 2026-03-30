const mongoose = require("mongoose");
const Counter = require("./counterModel");

const productSchema = new mongoose.Schema(
  {
    productId: { type: Number, unique: true, index: true },
    productName: { type: String, required: true, trim: true, maxlength: 200 },
    productDescription: { type: String, required: true, trim: true },
    productPrice: { type: Number, required: true, min: 0 },
    productImages: { type: [String], default: [] },
    productCategory: { type: String, required: true, trim: true },
    productStock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    relatedProducts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

productSchema.pre("save", async function (next) {
  const doc = this;

  // Only run this if it's a NEW product
  if (doc.isNew) {
    try {
      // Find the 'productId' counter and increment it by 1
      const counter = await Counter.findOneAndUpdate(
        { id: "productId" },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }, // Create it if it doesn't exist
      );

      // Assign the new sequence number to our product
      doc.productId = counter.seq;
      next();
    } catch (error) {
      next(error); // Pass the error to the controller
    }
  } else {
    next();
  }
});

module.exports = mongoose.model("Product", productSchema);
