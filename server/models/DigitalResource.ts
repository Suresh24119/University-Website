import mongoose from "mongoose";

const digitalResourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ["ebook", "ejournal", "database", "course", "video", "archive"],
    required: true,
  },
  author: String,
  publisher: String,
  publicationYear: Number,
  fileUrl: String,
  fileSize: String,
  format: String,
  coverImage: String,
  tags: [String],
  accessLevel: {
    type: String,
    enum: ["public", "student", "faculty", "admin"],
    default: "student",
  },
  downloads: {
    type: Number,
    default: 0,
  },
  views: {
    type: Number,
    default: 0,
  },
  featured: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

export default mongoose.model("DigitalResource", digitalResourceSchema);
