function mapGoogleBooksVolume(item, isbn) {
  const volumeInfo = item?.volumeInfo || {};
  const authors = volumeInfo.authors?.join(", ") || "";

  return {
    title: volumeInfo.title || "",
    author: authors,
    publisher: volumeInfo.publisher || "",
    isbn,
    coverImageUrl:
      volumeInfo.imageLinks?.thumbnail?.replace("http://", "https://") || "",
  };
}

export async function lookupBookByIsbn(isbn) {
  const response = await fetch(
    `https://www.googleapis.com/books/v1/volumes?q=isbn:${encodeURIComponent(isbn)}`
  );

  if (!response.ok) {
    throw new Error("Could not reach Google Books.");
  }

  const data = await response.json();
  const item = data.items?.[0];

  if (!item) {
    throw new Error("No book found for this ISBN.");
  }

  return mapGoogleBooksVolume(item, isbn);
}
