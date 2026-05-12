import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../theme";
import { formatDate } from "../utils/formatters";

export function BookCard({ book, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      {book.coverImageUrl ? (
        <Image source={{ uri: book.coverImageUrl }} style={styles.cover} />
      ) : (
        <View style={[styles.cover, styles.coverPlaceholder]}>
          <Text style={styles.placeholderText}>
            {book.bookFileType === "application/pdf" ? "PDF" : "No Cover"}
          </Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>
        <Text style={styles.meta}>
          {book.condition || "Good"} · {formatDate(book.createdAt)}
        </Text>
        {book.bookFileName ? (
          <Text style={styles.fileMeta} numberOfLines={1}>
            File: {book.bookFileName}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 14,
    padding: 14,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  pressed: {
    opacity: 0.92,
  },
  cover: {
    width: 72,
    height: 108,
    borderRadius: 10,
    backgroundColor: theme.colors.surfaceMuted,
  },
  coverPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    color: theme.colors.textMuted,
    fontSize: 11,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    gap: 6,
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    lineHeight: 24,
    fontFamily: theme.typography.title,
  },
  author: {
    color: theme.colors.primarySoft,
    fontSize: 14,
    fontWeight: "600",
  },
  meta: {
    color: theme.colors.textMuted,
    fontSize: 12,
  },
  fileMeta: {
    color: theme.colors.primarySoft,
    fontSize: 12,
  },
});
