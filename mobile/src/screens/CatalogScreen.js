import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { useBooks } from "../context/BooksContext";
import { ArchivistScreen } from "../components/ArchivistScreen";
import { BookCard } from "../components/BookCard";
import { EmptyState } from "../components/EmptyState";
import { theme } from "../theme";

export function CatalogScreen({ navigation }) {
  const { books, loading, loadBooks } = useBooks();

  useFocusEffect(
    useCallback(() => {
      loadBooks();
    }, [loadBooks])
  );

  return (
    <ArchivistScreen>
      <Text style={styles.title}>Catalog</Text>
      <Text style={styles.subtitle}>Every archived work, sorted by the latest folio entry.</Text>

      {loading ? (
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
    paddingVertical: 40,
  },
});
