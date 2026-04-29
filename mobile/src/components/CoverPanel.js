import { Image, StyleSheet, Text, View } from "react-native";
import { ActionButton } from "./ActionButton";
import { SectionCard } from "./SectionCard";
import { theme } from "../theme";

export function CoverPanel({
  coverUri,
  uploading,
  onSelectGallery,
  onOpenCamera,
  onOpenScanner,
}) {
  return (
    <SectionCard style={styles.card}>
      {coverUri ? (
        <Image source={{ uri: coverUri }} style={styles.cover} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderTitle}>Book Cover</Text>
          <Text style={styles.placeholderText}>
            Photograph or upload the front cover to complete the folio.
          </Text>
        </View>
      )}

      <View style={styles.actions}>
        <ActionButton
          title={uploading ? "Uploading..." : "Upload"}
          variant="secondary"
          compact
          onPress={onSelectGallery}
          disabled={uploading}
        />
        <ActionButton
          title="Camera"
          variant="secondary"
          compact
          onPress={onOpenCamera}
          disabled={uploading}
        />
        <ActionButton
          title="Scan ISBN"
          variant="ghost"
          compact
          onPress={onOpenScanner}
          disabled={uploading}
        />
      </View>
    </SectionCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.md,
  },
  cover: {
    width: "100%",
    aspectRatio: 0.72,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surfaceMuted,
  },
  placeholder: {
    width: "100%",
    aspectRatio: 0.72,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: theme.colors.surfaceMuted,
    gap: 10,
  },
  placeholderTitle: {
    fontSize: 22,
    color: theme.colors.primary,
    fontFamily: theme.typography.title,
  },
  placeholderText: {
    color: theme.colors.textMuted,
    textAlign: "center",
    lineHeight: 20,
  },
  actions: {
    gap: 10,
  },
});
