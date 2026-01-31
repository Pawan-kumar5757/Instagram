const BookService = require("../services/book.service");

class BookController {
  static async createBook(req, res) {
    const book = await BookService.createBook(req.body);
    res.status(201).json(book);
  }

  static async exploreBooks(req, res) {
    const result = await BookService.exploreBooks(req.query);
    res.json(result);
  }
}

module.exports = BookController;
