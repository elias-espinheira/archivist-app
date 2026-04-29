import { StyleSheet, Text, View } from "react-native";
import { useBooks } from "../context/BooksContext";
import { ArchivistScreen } from "../components/ArchivistScreen";
import { SectionCard } from "../components/SectionCard";
import { BookCard } from "../components/BookCard";
import { StatTile } from "../components/StatTile";
import { theme } from "../theme";

export function LibraryScreen({ navigation }) {
  const { books } = useBooks();
  const latest = books.slice(0, 3);

  return (
    <ArchivistScreen>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>Private Library</Text>
        <Text style={styles.title}>The Archivist</Text>
        <Text style={styles.subtitle}>
          A calm folio for cataloguing your personal shelves, editions and covers.
        </Text>
      </View>

      <View style={styles.statsRow}>
        <StatTile label="Archived Volumes" value={books.length} />
        <StatTile
          label="Distinct Authors"
          value={new Set(books.map((book) => book.author)).size}
        />
      </View>

      <SectionCard>
        <Text style={styles.sectionTitle}>Recent Entries</Text>
        <View style={styles.list}>
          {latest.length ? (
            latest.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onPress={() => navigation.navigate("BookDetails", { bookId: book.id })}
              />
            ))
          ) : (
            <Text style={styles.emptyText}>
              Your archive is still blank. Add the first volume from the Add Book tab.
            </Text>
          )}
        </View>
      </SectionCard>
    </ArchivistScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: 8,
    paddingVertical: 8,
  },
  eyebrow: {
    color: theme.colors.primarySoft,
    textTransform: "uppercase",
    letterSpacing: 1,
    fontSize: 12,
  },
  title: {
    fontSize: 38,
    color: theme.colors.text,
    fontFamily: theme.typography.title,
  },
  subtitle: {
    color: theme.colors.textMuted,
    lineHeight: 22,
    maxWidth: 480,
  },
  statsRow: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 26,
    color: theme.colors.text,
    fontFamily: theme.typography.title,
    marginBottom: theme.spacing.md,
  },
  list: {
    gap: theme.spacing.sm,
  },
  emptyText: {
    color: theme.colors.textMuted,
    lineHeight: 20,
  },
});
