import { useMemo, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBooks } from "../context/BooksContext";
import { useBookForm } from "../hooks/useBookForm";
import { lookupBookByIsbn } from "../services/googleBooksService";
import { uploadBookAsset, uploadCoverImage } from "../services/uploadService";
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
  const [uploadingDocument, setUploadingDocument] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [localCoverUri, setLocalCoverUri] = useState("");
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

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
          bookFileUrl: "",
          bookFileName: "",
          bookFileType: "",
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

  const resolveDocumentType = useCallback((asset) => {
    if (asset.mimeType) {
      return asset.mimeType;
    }

    const extension = asset.name?.split(".").pop()?.toLowerCase();

    switch (extension) {
      case "pdf":
        return "application/pdf";
      case "doc":
        return "application/msword";
      case "docx":
        return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
      case "png":
        return "image/png";
      case "jpg":
      case "jpeg":
      case "webp":
        return "image/jpeg";
      default:
        return "";
    }
  }, []);

  const handleCoverUpload = async (uri) => {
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

  const handleBookFileUpload = async (asset) => {
    try {
      setUploadingDocument(true);
      const uploaded = await uploadBookAsset(asset);
      updateField("bookFileUrl", uploaded.url);
      updateField("bookFileName", uploaded.originalName || asset.name || "");
      updateField("bookFileType", uploaded.mimeType || asset.mimeType || "");
      if (!form.coverImageUrl && uploaded.generatedCoverUrl) {
        updateField("coverImageUrl", uploaded.generatedCoverUrl);
        setLocalCoverUri(uploaded.generatedCoverUrl);
      }

      Alert.alert(
        "Book file attached",
        uploaded.generatedCoverUrl
          ? "The file was linked and the first PDF page was used as cover. You can still replace it manually."
          : "The PDF or document was linked to this archive entry. You can still add a separate cover image with Camera or by choosing an image file."
      );
    } catch (error) {
      Alert.alert("Document upload failed", error.message);
    } finally {
      setUploadingDocument(false);
    }
  };

  const handleDocumentPick = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        "image/*",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ],
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (result.canceled || !result.assets?.[0]) {
      return;
    }

    const asset = result.assets[0];
    const mimeType = resolveDocumentType(asset);

    if (mimeType.startsWith("image/")) {
      await handleCoverUpload(asset.uri);
      return;
    }

    if (
      mimeType === "application/pdf" ||
      mimeType === "application/msword" ||
      mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      await handleBookFileUpload(asset);
      return;
    }

    Alert.alert(
      "Unsupported file",
      "Please choose an image, PDF, DOC or DOCX file."
    );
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

  const handleClearCover = () => {
    setLocalCoverUri("");
    updateField("coverImageUrl", "");
  };

  const handleClearFile = () => {
    updateField("bookFileUrl", "");
    updateField("bookFileName", "");
    updateField("bookFileType", "");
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
        bookFileUrl: form.bookFileUrl,
        bookFileName: form.bookFileName,
        bookFileType: form.bookFileType,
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

  const busy = submitting || uploading || uploadingDocument;

  return (
    <ArchivistScreen scroll={false}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.screen}
      >
        <ScrollView
          style={styles.scrollArea}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: 140 + insets.bottom },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Add Book</Text>
          <Text style={styles.subtitle}>
            Register the folio exactly as it sits in your private collection.
          </Text>

          <View style={[styles.layout, isWide && styles.layoutWide]}>
            <View style={styles.coverColumn}>
              <CoverPanel
                coverUri={previewUri}
                uploading={uploading || uploadingDocument}
                fileName={form.bookFileName}
                fileType={form.bookFileType}
                onSelectGallery={handleDocumentPick}
                onOpenCamera={() => setCameraOpen(true)}
                onOpenScanner={() => setScannerOpen(true)}
                onClearCover={handleClearCover}
                onClearFile={handleClearFile}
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
            </SectionCard>
          </View>
        </ScrollView>

        <View
          style={[
            styles.fixedActions,
            { paddingBottom: 12 + insets.bottom },
          ]}
        >
          <ActionButton
            title="Lookup ISBN"
            variant="secondary"
            onPress={() => handleIsbnLookup(form.isbn)}
            disabled={!form.isbn.trim() || busy}
          />
          <ActionButton
            title={submitting ? "Archiving..." : archiveLabel}
            onPress={handleSubmit}
            disabled={busy}
          />
        </View>
      </KeyboardAvoidingView>

      <CameraCaptureModal
        visible={cameraOpen}
        onClose={() => setCameraOpen(false)}
        onCapture={handleCoverUpload}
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
  screen: {
    flex: 1,
  },
  scrollArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    gap: theme.spacing.md,
  },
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
  fixedActions: {
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: 10,
    gap: 10,
  },
});
