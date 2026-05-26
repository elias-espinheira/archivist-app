import { Image, StyleSheet, Text, View } from "react-native";
import { ActionButton } from "./ActionButton";
import { SectionCard } from "./SectionCard";
import { theme } from "../theme";

export function CoverPanel({
  coverUri,
  uploading,
  fileName,
  fileType,
  onSelectGallery,
  onOpenCamera,
  onOpenScanner,
  onClearCover,
  onClearFile,
}) {
  return (
    <SectionCard style={styles.card}>
      {coverUri ? (
        <Image source={{ uri: coverUri }} style={styles.cover} />
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderTitle}>Book Cover</Text>
          <Text style={styles.placeholderText}>
            Photograph the front cover or choose an image. PDF, DOC and DOCX files are attached as the book document.
          </Text>
        </View>
      )}

      {fileName ? (
        <View style={styles.fileCard}>
          <Text style={styles.fileEyebrow}>Attached file</Text>
          <Text style={styles.fileName} numberOfLines={2}>
            {fileName}
          </Text>
          <Text style={styles.fileMeta}>{fileType || "Document"}</Text>
        </View>
      ) : null}

      <View style={styles.actions}>
        <ActionButton
          title={uploading ? "Uploading..." : "Upload File"}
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
        {coverUri ? (
          <ActionButton
            title="Remove Cover"
            variant="ghost"
            compact
            onPress={onClearCover}
            disabled={uploading}
          />
        ) : null}
        {fileName ? (
          <ActionButton
            title="Remove File"
            variant="ghost"
            compact
            onPress={onClearFile}
            disabled={uploading}
          />
        ) : null}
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
  fileCard: {
    gap: 4,
    padding: 14,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surfaceMuted,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  fileEyebrow: {
    color: theme.colors.textMuted,
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  fileName: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "600",
  },
  fileMeta: {
    color: theme.colors.primarySoft,
    fontSize: 12,
  },
  actions: {
    gap: 10,
  },
});
