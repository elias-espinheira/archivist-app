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
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_books_title ON books USING btree (title);
CREATE INDEX IF NOT EXISTS idx_books_author ON books USING btree (author);
CREATE INDEX IF NOT EXISTS idx_books_isbn ON books USING btree (isbn);
