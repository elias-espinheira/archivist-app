import { useMemo, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { useBooks } from "../context/BooksContext";
import { useBookForm } from "../hooks/useBookForm";
import { lookupBookByIsbn } from "../services/googleBooksService";
import { uploadCoverImage } from "../services/uploadService";
import { ArchivistScreen } from "../components/ArchivistScreen";
import { SectionCard } from "../components/SectionCard";
import { FormField } from "../components/FormField";
import { ConditionPicker } from "../components/ConditionPicker";
import { ActionButton } from "../components/ActionButton";
import { CoverPanel } from "../components/CoverPanel";
import { CameraCaptureModal } from "../components/CameraCaptureModal";
import { IsbnScannerModal } from "../components/IsbnScannerModal";
import { theme } from "../theme";

export function AddBookScreen({ route, navigation }) {
  const editingBook = route.params?.book || null;
  const { addBook, editBook } = useBooks();
  const { form, updateField, mergeValues, setForm } = useBookForm(editingBook);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [localCoverUri, setLocalCoverUri] = useState("");
  const { width } = useWindowDimensions();

  useFocusEffect(
    useCallback(() => {
      if (!route.params?.book) {
        setForm({
          title: "",
          author: "",
          originalTitle: "",
          publisher: "",
          edition: "",
          isbn: "",
          translator: "",
          condition: "Good",
          coverImageUrl: "",
        });
        setLocalCoverUri("");
      }
    }, [route.params?.book, setForm])
  );

  const previewUri = localCoverUri || form.coverImageUrl;
  const isWide = width >= 900;
  const isEditing = Boolean(editingBook?.id);

  const archiveLabel = useMemo(
    () => (isEditing ? "Update Book" : "Archive Book"),
    [isEditing]
  );

  const handleUpload = async (uri) => {
    try {
      setUploading(true);
      setLocalCoverUri(uri);
      const uploaded = await uploadCoverImage(uri);
      updateField("coverImageUrl", uploaded.url);
    } catch (error) {
      Alert.alert("Upload failed", error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleGalleryPick = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Gallery access is required to select a cover.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.85,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      await handleUpload(result.assets[0].uri);
    }
  };

  const handleIsbnLookup = async (rawIsbn) => {
    try {
      const isbn = rawIsbn.replace(/[^0-9Xx]/g, "");
      updateField("isbn", isbn);
      const data = await lookupBookByIsbn(isbn);
      mergeValues(data);
    } catch (error) {
      Alert.alert("ISBN lookup", error.message);
    }
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.author.trim()) {
      Alert.alert("Required fields", "Title and Primary Author are required.");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        title: form.title,
        author: form.author,
        originalTitle: form.originalTitle,
        publisher: form.publisher,
        edition: form.edition,
        isbn: form.isbn,
        translator: form.translator,
        condition: form.condition,
        coverImageUrl: form.coverImageUrl,
      };

      const saved = isEditing
        ? await editBook(editingBook.id, payload)
        : await addBook(payload);

      Alert.alert("Archived", "Book record saved successfully.");
      navigation.setParams({ book: undefined });
      navigation.navigate("BookDetails", { bookId: saved.id });
    } catch (error) {
      Alert.alert("Save failed", error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ArchivistScreen>
      <Text style={styles.title}>Add Book</Text>
      <Text style={styles.subtitle}>
        Register the folio exactly as it sits in your private collection.
      </Text>

      <View style={[styles.layout, isWide && styles.layoutWide]}>
        <View style={styles.coverColumn}>
          <CoverPanel
            coverUri={previewUri}
            uploading={uploading}
            onSelectGallery={handleGalleryPick}
            onOpenCamera={() => setCameraOpen(true)}
            onOpenScanner={() => setScannerOpen(true)}
          />
        </View>

        <SectionCard style={styles.formColumn}>
          <Text style={styles.formHeading}>Folio Registration</Text>
          <View style={styles.formGrid}>
            <FormField
              label="Title"
              value={form.title}
              onChangeText={(value) => updateField("title", value)}
              placeholder="Work Title"
            />
            <FormField
              label="Primary Author"
              value={form.author}
              onChangeText={(value) => updateField("author", value)}
              placeholder="Primary Author"
            />
            <FormField
              label="Original Title"
              value={form.originalTitle}
              onChangeText={(value) => updateField("originalTitle", value)}
              placeholder="Original Title"
            />
            <FormField
              label="Publisher"
              value={form.publisher}
              onChangeText={(value) => updateField("publisher", value)}
              placeholder="Publisher"
            />
            <FormField
              label="Edition"
              value={form.edition}
              onChangeText={(value) => updateField("edition", value)}
              placeholder="Edition"
            />
            <FormField
              label="ISBN"
              value={form.isbn}
              onChangeText={(value) => updateField("isbn", value)}
              placeholder="ISBN Number"
            />
            <FormField
              label="Translator"
              value={form.translator}
              onChangeText={(value) => updateField("translator", value)}
              placeholder="Translation"
            />
            <ConditionPicker
              value={form.condition}
              onValueChange={(value) => updateField("condition", value)}
            />
          </View>

          <View style={styles.buttonGroup}>
            <ActionButton
              title="Lookup ISBN"
              variant="secondary"
              onPress={() => handleIsbnLookup(form.isbn)}
              disabled={!form.isbn.trim()}
            />
            <ActionButton
              title={submitting ? "Archiving..." : archiveLabel}
              onPress={handleSubmit}
              disabled={submitting || uploading}
            />
          </View>
        </SectionCard>
      </View>

      <CameraCaptureModal
        visible={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={handleUpload}
      />
      <IsbnScannerModal
        visible={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onIsbnFound={handleIsbnLookup}
      />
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
    marginBottom: 6,
  },
  layout: {
    gap: theme.spacing.md,
  },
  layoutWide: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  coverColumn: {
    flex: 1,
  },
  formColumn: {
    flex: 1.35,
    gap: theme.spacing.md,
  },
  formHeading: {
    fontSize: 28,
    color: theme.colors.text,
    fontFamily: theme.typography.title,
  },
  formGrid: {
    gap: theme.spacing.md,
  },
  buttonGroup: {
    gap: 12,
    marginTop: 4,
  },
});
