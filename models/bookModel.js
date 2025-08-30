import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please enter the book title"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Please enter the author name"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Please enter the selling price"],
    },
    originalPrice: {
      type: Number,
      required: [true, "Please enter the original price"],
    },
    image: {
      type: String, // URL of image or file path
      required: [true, "Please provide a book image"],
    },
    category: {
      type: String,
      required: [true, "Please specify the category"],
      enum: ["Sikh-History", "Novel", "Stories", "Poetry", "Motivational", "Other"],
      default: "Other",
    },
    description: {
      type: String,
      required: [true, "Please provide a book description"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);
