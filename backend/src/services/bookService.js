const pool = require("../config/database");

const normalizeBook = (row) => ({
  id: row.id,
  title: row.title,
  author: row.author,
  originalTitle: row.original_title,
  publisher: row.publisher,
  edition: row.edition,
  isbn: row.isbn,
  translator: row.translator,
  condition: row.condition,
  coverImageUrl: row.cover_image_url,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const baseFields = `
  title,
  author,
  original_title,
  publisher,
  edition,
  isbn,
  translator,
  condition,
  cover_image_url
`;

async function listBooks(searchTerm) {
  if (searchTerm) {
    const query = `
      SELECT * FROM books
      WHERE
        title ILIKE $1 OR
        author ILIKE $1 OR
        isbn ILIKE $1
      ORDER BY created_at DESC
    `;
    const result = await pool.query(query, [`%${searchTerm}%`]);
    return result.rows.map(normalizeBook);
  }

  const result = await pool.query("SELECT * FROM books ORDER BY created_at DESC");
  return result.rows.map(normalizeBook);
}

async function getBookById(id) {
  const result = await pool.query("SELECT * FROM books WHERE id = $1 LIMIT 1", [id]);
  return result.rows[0] ? normalizeBook(result.rows[0]) : null;
}

async function createBook(payload) {
  const values = [
    payload.title,
    payload.author,
    payload.originalTitle,
    payload.publisher,
    payload.edition,
    payload.isbn,
    payload.translator,
    payload.condition,
    payload.coverImageUrl,
  ];

  const query = `
    INSERT INTO books (${baseFields}, created_at, updated_at)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
    RETURNING *
  `;

  const result = await pool.query(query, values);
  return normalizeBook(result.rows[0]);
}

async function updateBook(id, payload) {
  const values = [
    payload.title,
    payload.author,
    payload.originalTitle,
    payload.publisher,
    payload.edition,
    payload.isbn,
    payload.translator,
    payload.condition,
    payload.coverImageUrl,
    id,
  ];

  const query = `
    UPDATE books
    SET
      title = $1,
      author = $2,
      original_title = $3,
      publisher = $4,
      edition = $5,
      isbn = $6,
      translator = $7,
      condition = $8,
      cover_image_url = $9,
      updated_at = NOW()
    WHERE id = $10
    RETURNING *
  `;

  const result = await pool.query(query, values);
  return result.rows[0] ? normalizeBook(result.rows[0]) : null;
}

async function deleteBook(id) {
  const result = await pool.query("DELETE FROM books WHERE id = $1 RETURNING id", [id]);
  return Boolean(result.rowCount);
}

module.exports = {
  listBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
