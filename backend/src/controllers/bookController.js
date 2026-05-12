const bookService = require("../services/bookService");

const requiredFields = ["title", "author"];

function buildPayload(body) {
  return {
    title: body.title?.trim() || "",
    author: body.author?.trim() || "",
    originalTitle: body.originalTitle?.trim() || "",
    publisher: body.publisher?.trim() || "",
    edition: body.edition?.trim() || "",
    isbn: body.isbn?.trim() || "",
    translator: body.translator?.trim() || "",
    condition: body.condition?.trim() || "Good",
    coverImageUrl: body.coverImageUrl?.trim() || "",
    bookFileUrl: body.bookFileUrl?.trim() || "",
    bookFileName: body.bookFileName?.trim() || "",
    bookFileType: body.bookFileType?.trim() || "",
  };
}

function validatePayload(payload) {
  const missing = requiredFields.filter((field) => !payload[field]);
  return missing;
}

async function listBooks(req, res, next) {
  try {
    const books = await bookService.listBooks(req.query.query?.trim());
    res.json(books);
  } catch (error) {
    next(error);
  }
}

async function getBook(req, res, next) {
  try {
    const book = await bookService.getBookById(req.params.id);

    if (!book) {
      res.status(404).json({ message: "Book not found." });
      return;
    }

    res.json(book);
  } catch (error) {
    next(error);
  }
}

async function createBook(req, res, next) {
  try {
    const payload = buildPayload(req.body);
    const missing = validatePayload(payload);

    if (missing.length) {
      res.status(400).json({ message: `Missing required fields: ${missing.join(", ")}` });
      return;
    }

    const book = await bookService.createBook(payload);
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
}

async function updateBook(req, res, next) {
  try {
    const payload = buildPayload(req.body);
    const missing = validatePayload(payload);

    if (missing.length) {
      res.status(400).json({ message: `Missing required fields: ${missing.join(", ")}` });
      return;
    }

    const book = await bookService.updateBook(req.params.id, payload);

    if (!book) {
      res.status(404).json({ message: "Book not found." });
      return;
    }

    res.json(book);
  } catch (error) {
    next(error);
  }
}

async function deleteBook(req, res, next) {
  try {
    const deleted = await bookService.deleteBook(req.params.id);

    if (!deleted) {
      res.status(404).json({ message: "Book not found." });
      return;
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
};
