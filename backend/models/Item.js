import mongoose from "mongoose";
const field = (maxlength, options = {}) => ({
  type: String,
  required: true,
  trim: true,
  maxlength,
  ...options,
});
const schema = new mongoose.Schema(
  {
    itemName: field(90),
    description: field(1000),
    reportType: field(5, { enum: ["Lost", "Found"] }),
    category: field(20, {
      enum: ["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"],
    }),
    location: field(100),
    reportDate: { type: Date, required: true },
    studentName: field(80),
    rollNumber: field(32, { match: /^[a-z0-9_-]+$/i }),
    contactEmail: field(254, {
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    }),
    status: field(10, {
      enum: ["Open", "Claimed", "Returned"],
      default: "Open",
    }),
  },
  { timestamps: true, collection: "items", versionKey: false },
);
export default mongoose.model("Item", schema);
