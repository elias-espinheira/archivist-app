import { useEffect, useState } from "react";
import { DEFAULT_BOOK } from "../utils/constants";

export function useBookForm(initialBook) {
  const [form, setForm] = useState(DEFAULT_BOOK);

  useEffect(() => {
    if (initialBook) {
      setForm({
        title: initialBook.title || "",
        author: initialBook.author || "",
        originalTitle: initialBook.originalTitle || "",
        publisher: initialBook.publisher || "",
        edition: initialBook.edition || "",
        isbn: initialBook.isbn || "",
        translator: initialBook.translator || "",
        condition: initialBook.condition || "Good",
        coverImageUrl: initialBook.coverImageUrl || "",
        bookFileUrl: initialBook.bookFileUrl || "",
        bookFileName: initialBook.bookFileName || "",
        bookFileType: initialBook.bookFileType || "",
      });
      return;
    }

    setForm(DEFAULT_BOOK);
  }, [initialBook]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const mergeValues = (values) => {
    setForm((current) => ({ ...current, ...values }));
  };

  return {
    form,
    setForm,
    updateField,
    mergeValues,
  };
}
