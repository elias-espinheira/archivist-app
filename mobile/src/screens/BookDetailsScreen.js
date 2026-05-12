import { useEffect, useState } from "react";
import { Alert, Image, Linking, StyleSheet, Text, View } from "react-native";
import { ArchivistScreen } from "../components/ArchivistScreen";
import { SectionCard } from "../components/SectionCard";
import { ActionButton } from "../components/ActionButton";
import { useBooks } from "../context/BooksContext";
import { formatDate } from "../utils/formatters";
import { theme } from "../theme";

function MetadataRow({ label, value }) {
  return (
    <View style={styles.metadataRow}>
      <Text style={styles.metadataLabel}>{label}</Text>
      <Text style={styles.metadataValue}>{value || "Not provided"}</Text>
    </View>
  );
}

export function BookDetailsScreen({ route, navigation }) {
  const { bookId } = route.params;
  const { getBook, removeBook } = useBooks();
  const [book, setBook] = useState(null);

  useEffect(() => {
    getBook(bookId).then(setBook).catch(() => setBook(null));
  }, [bookId, getBook]);

  const handleDelete = () => {
    Alert.alert("Delete book", "Remove this book from the archive?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await removeBook(bookId);
          navigation.navigate("Catalog");
        },
      },
    ]);
  };

  const handleOpenFile = async () => {
    if (!book?.bookFileUrl) {
      return;
    }

    const supported = await Linking.canOpenURL(book.bookFileUrl);
    if (!supported) {
      Alert.alert("Cannot open file", "This device cannot open the attached document.");
      return;
    }

    await Linking.openURL(book.bookFileUrl);
  };

  if (!book) {
    return (
      <ArchivistScreen>
        <Text style={styles.title}>Book not found</Text>
      </ArchivistScreen>
    );
  }

  return (
    <ArchivistScreen>
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.subtitle}>{book.author}</Text>

      <View style={styles.layout}>
        {book.coverImageUrl ? (
          <Image source={{ uri: book.coverImageUrl }} style={styles.cover} />
        ) : (
          <View style={[styles.cover, styles.coverPlaceholder]}>
            <Text style={styles.coverPlaceholderText}>
              {book.bookFileType === "application/pdf" ? "PDF attached" : "No cover"}
            </Text>
          </View>
        )}

        <SectionCard style={styles.detailsCard}>
          <MetadataRow label="Original Title" value={book.originalTitle} />
          <MetadataRow label="Publisher" value={book.publisher} />
          <MetadataRow label="Edition" value={book.edition} />
          <MetadataRow label="ISBN" value={book.isbn} />
          <MetadataRow label="Translator" value={book.translator} />
          <MetadataRow label="Condition" value={book.condition} />
          <MetadataRow label="Book File" value={book.bookFileName || "No document attached"} />
          <MetadataRow label="Archived" value={formatDate(book.createdAt)} />
        </SectionCard>
      </View>

      <View style={styles.actions}>
        {book.bookFileUrl ? (
          <ActionButton title="Open File" variant="secondary" onPress={handleOpenFile} />
        ) : null}
        <ActionButton
          title="Edit"
          variant={book.bookFileUrl ? "ghost" : "secondary"}
          onPress={() =>
            navigation.navigate("HomeTabs", {
              screen: "AddBook",
              params: { book },
            })
          }
        />
        <ActionButton title="Delete" variant="ghost" onPress={handleDelete} />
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
    color: theme.colors.primarySoft,
    fontSize: 16,
    fontWeight: "600",
  },
  layout: {
    gap: theme.spacing.md,
  },
  cover: {
    width: "100%",
    aspectRatio: 0.72,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceMuted,
  },
  coverPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  coverPlaceholderText: {
    color: theme.colors.textMuted,
  },
  detailsCard: {
    gap: theme.spacing.sm,
  },
  metadataRow: {
    gap: 4,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.surfaceMuted,
  },
  metadataLabel: {
    color: theme.colors.textMuted,
    textTransform: "uppercase",
    fontSize: 12,
  },
  metadataValue: {
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 22,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
  },
});
