import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  createBook,
  deleteBook,
  fetchBookById,
  fetchBooks,
  updateBook,
} from "../services/bookService";

const BooksContext = createContext(null);

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBooks = useCallback(async (query) => {
    try {
      setLoading(true);
      setError("");
      const data = await fetchBooks(query);
      setBooks(data);
      return data;
    } catch (err) {
      setError(err.message || "Could not load books.");
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBooks();
  }, []);

  const addBook = useCallback(async (payload) => {
    const book = await createBook(payload);
    setBooks((current) => [book, ...current]);
    return book;
  }, []);

  const editBook = useCallback(async (id, payload) => {
    const book = await updateBook(id, payload);
    setBooks((current) => current.map((item) => (item.id === id ? book : item)));
    return book;
  }, []);

  const removeBook = useCallback(async (id) => {
    await deleteBook(id);
    setBooks((current) => current.filter((item) => item.id !== id));
  }, []);

  const getBook = useCallback(
    async (id) => {
      const cached = books.find((item) => item.id === id);
      if (cached) {
        return cached;
      }
      return fetchBookById(id);
    },
    [books]
  );

  const value = useMemo(
    () => ({
      books,
      loading,
      error,
      loadBooks,
      addBook,
      editBook,
      removeBook,
      getBook,
    }),
    [books, loading, error]
  );

  return <BooksContext.Provider value={value}>{children}</BooksContext.Provider>;
}

export function useBooks() {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error("useBooks must be used within BooksProvider.");
  }

  return context;
}
