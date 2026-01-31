const { Schema, model } = require("mongoose");

const BookSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      index: true
    },
    description: {
      type: String,
      required: true
    },
    author: {
      type: String,
      required: true,
      index: true
    },
    publishDate: {
      type: Date,
      index: true
    }
  },
  { timestamps: true }
);

// Text search index
BookSchema.index({ name: "text", description: "text" });

module.exports = model("Book", BookSchema);
