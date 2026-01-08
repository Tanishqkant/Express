const { BOOKS } = require("../models/book");

exports.getAllbooks = function (req, res) {
  res.json(BOOKS);
};
exports.getAllbooksById = function (req, res) {
  const id = parseInt(req.params.id);

  if (isNaN(id)) return res.status(400).json({ error: `it is a bad req` });
  const book = BOOKS.find((e) => e.id === id);

  if (!book)
    return res.status(404).json({ error: `Book with id ${id} not found` });
  return res.json(book);
};

exports.postBook = function (req, res) {
  const { title, author } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  if (!author || author.trim() === "") {
    return res.status(400).json({ error: "Author is required" });
  }

  const id = BOOKS.length + 1;
  const book = { id, title, author };
  BOOKS.push(book);

  return res.status(201).json({ message: "Book created successfully", book });
};

exports.deleteBook = function (req, res) {
  const id = parseInt(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: `id must be a number` });
  const indexToDelet = BOOKS.findIndex((e) => e.id === id);
  if (indexToDelet < 0)
    return res.end.status(404).json({ error: `dose not exist` });

  BOOKS.splice(indexToDelet, 1);
  return res.status(200).json({ message: `Book deleted` });
};
