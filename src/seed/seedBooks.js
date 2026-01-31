require("dotenv").config();

const connectDB = require("../config/db");
const Book = require("../models/book.model");

const books = Array.from({ length: 15 }).map((_, i) => ({
  name: `Book ${i + 1}`,
  description: `Description for book ${i + 1}`.repeat(10),
  author: i % 3 === 0 ? "George Orwell" : "Yuval Noah Harari",
  publishDate: new Date(2001 + i, 0, 1)
}));

(async () => {
  await connectDB();
  await Book.deleteMany({});
  await Book.insertMany(books);
  console.log("Seed completed");
  process.exit();
})();
