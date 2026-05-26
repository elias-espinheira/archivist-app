import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { ArchivistScreen } from "../components/ArchivistScreen";
import { SearchInput } from "../components/SearchInput";
import { EmptyState } from "../components/EmptyState";
import { BookCard } from "../components/BookCard";
import { fetchBooks } from "../services/bookService";
import { theme } from "../theme";

export function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const trimmedQuery = query.trim();

  useEffect(() => {
    let active = true;

    if (!trimmedQuery) {
      setResults([]);
      setLoading(false);
      setError("");
      return () => {
        active = false;
      };
    }

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchBooks(trimmedQuery);
        if (active) {
          setResults(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Search unavailable.");
          setResults([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [trimmedQuery]);

  return (
    <ArchivistScreen>
      <Text style={styles.title}>Search</Text>
      <Text style={styles.subtitle}>Find entries by title, author or ISBN.</Text>
      <SearchInput value={query} onChangeText={setQuery} />

      <View style={styles.results}>
        {!trimmedQuery ? (
          <EmptyState
            title="Start searching"
            description="Type a title, author, or ISBN to search your archive."
          />
        ) : loading ? (
          <View style={styles.loading}>
            <ActivityIndicator color={theme.colors.primary} />
          </View>
        ) : error ? (
          <EmptyState title="Search failed" description={error} />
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
  },
  results: {
    gap: theme.spacing.sm,
  },
  loading: {
    paddingVertical: 32,
  },
});
