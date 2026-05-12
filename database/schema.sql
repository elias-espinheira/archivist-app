CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  original_title TEXT,
  publisher TEXT,
  edition TEXT,
  isbn TEXT,
  translator TEXT,
  condition TEXT,
  cover_image_url TEXT,
  book_file_url TEXT,
  book_file_name TEXT,
  book_file_type TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

ALTER TABLE books ADD COLUMN IF NOT EXISTS book_file_url TEXT;
ALTER TABLE books ADD COLUMN IF NOT EXISTS book_file_name TEXT;
ALTER TABLE books ADD COLUMN IF NOT EXISTS book_file_type TEXT;

CREATE INDEX IF NOT EXISTS idx_books_title ON books USING btree (title);
CREATE INDEX IF NOT EXISTS idx_books_author ON books USING btree (author);
CREATE INDEX IF NOT EXISTS idx_books_isbn ON books USING btree (isbn);
