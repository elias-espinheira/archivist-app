import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ArchivistScreen } from "../components/ArchivistScreen";
import { SearchInput } from "../components/SearchInput";
import { EmptyState } from "../components/EmptyState";
import { BookCard } from "../components/BookCard";
import { fetchBooks } from "../services/bookService";
import { theme } from "../theme";

export function SearchScreen({ navigation }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    let active = true;

    const timer = setTimeout(async () => {
      const data = await fetchBooks(query);
      if (active) {
        setResults(data);
      }
    }, 350);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <ArchivistScreen>
      <Text style={styles.title}>Search</Text>
      <Text style={styles.subtitle}>Find entries by title, author or ISBN.</Text>
      <SearchInput value={query} onChangeText={setQuery} />

      <View style={styles.results}>
        {results.length ? (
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
});
