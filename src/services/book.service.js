const Book = require("../models/book.model");

class BookService {
  static async createBook(payload) {
    const book = new Book(payload);
    return book.save();
  }

  static async exploreBooks(queryParams) {
    let {
      search,
      author,
      from,
      to,
      page = 1,
      limit = 10,
      sortBy = "publishDate",
      order = "desc"
    } = queryParams;

    page = Number(page);
    limit = Math.min(Number(limit), 50);

    const query = {};

    // Text search
    if (search) {
      query.$text = { $search: search };
    }

    // Author filter (case-insensitive exact)
    if (author) {
      query.author = { $regex: `^${author}$`, $options: "i" };
    }

    // Publish date range (inclusive)
    if (from || to) {
      query.publishDate = {};
      if (from) query.publishDate.$gte = new Date(from);
      if (to) query.publishDate.$lte = new Date(to);
    }

    const skip = (page - 1) * limit;
    const sortOrder = order === "asc" ? 1 : -1;

    const [books, total] = await Promise.all([
      Book.find(query)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit),
      Book.countDocuments(query)
    ]);

    return {
      data: books,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }
}

module.exports = BookService;
