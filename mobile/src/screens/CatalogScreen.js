import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useBooks } from "../context/BooksContext";
import { ArchivistScreen } from "../components/ArchivistScreen";
import { SearchInput } from "../components/SearchInput";
import { BookCard } from "../components/BookCard";
import { EmptyState } from "../components/EmptyState";
import { fetchBooks } from "../services/bookService";
import { theme } from "../theme";

export function CatalogScreen({ navigation }) {
  const { books, loading, loadBooks } = useBooks();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");
  const trimmedQuery = query.trim();
  const hasQuery = Boolean(trimmedQuery);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  useEffect(() => {
    let active = true;

    if (!hasQuery) {
      setResults([]);
      setSearchLoading(false);
      setSearchError("");
      return () => {
        active = false;
      };
    }

    const timer = setTimeout(async () => {
      try {
        setSearchLoading(true);
        setSearchError("");
        const data = await fetchBooks(trimmedQuery);
        if (active) {
          setResults(data);
        }
      } catch (error) {
        if (active) {
          setSearchError(error.message || "Search unavailable.");
          setResults([]);
        }
      } finally {
        if (active) {
          setSearchLoading(false);
        }
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [hasQuery, trimmedQuery]);

  return (
    <ArchivistScreen>
      <Text style={styles.title}>Catalog</Text>
      <Text style={styles.subtitle}>Every archived work, sorted by the latest folio entry.</Text>
      <SearchInput value={query} onChangeText={setQuery} />

      {hasQuery ? (
        <View style={styles.list}>
          {searchLoading ? (
            <View style={styles.loading}>
              <ActivityIndicator color={theme.colors.primary} />
            </View>
          ) : searchError ? (
            <EmptyState title="Search failed" description={searchError} />
          ) : results.length ? (
            results.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onPress={() => navigation.navigate("BookDetails", { bookId: book.id })}
              />
            ))
          ) : (
            <EmptyState
              title="No matching records"
              description="Try a different title, author name or ISBN fragment."
            />
          )}
        </View>
      ) : loading ? (
        <View style={styles.loading}>
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      ) : books.length ? (
        <View style={styles.list}>
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onPress={() => navigation.navigate("BookDetails", { bookId: book.id })}
            />
          ))}
        </View>
      ) : (
        <EmptyState
          title="No archived books"
          description="Create your first entry in Add Book and the catalog will appear here."
        />
      )}
    </ArchivistScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 34,
    color: theme.colors.text,
    fontFamily: theme.typography.title,
  },
  subtitle: {
    color: theme.colors.textMuted,
    marginBottom: 4,
  },
  list: {
    gap: theme.spacing.sm,
  },
  loading: {
    paddingVertical: 32,
  },
});
