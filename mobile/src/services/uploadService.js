import { api } from "./api";

function inferMimeType(filename, fallbackType = "") {
  if (fallbackType) {
    return fallbackType;
  }

  const extension = filename.split(".").pop()?.toLowerCase();

  switch (extension) {
    case "png":
      return "image/png";
    case "pdf":
      return "application/pdf";
    case "doc":
      return "application/msword";
    case "docx":
      return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    default:
      return "image/jpeg";
  }
}

async function uploadAsset({ uri, name, mimeType }) {
  const filename = name || uri.split("/").pop() || `upload-${Date.now()}`;
  const formData = new FormData();
  formData.append("file", {
    uri,
    name: filename,
    type: inferMimeType(filename, mimeType),
  });

  const response = await api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

export async function uploadCoverImage(uri) {
  const filename = uri.split("/").pop() || `cover-${Date.now()}.jpg`;
  return uploadAsset({ uri, name: filename });
}

export async function uploadBookAsset(asset) {
  return uploadAsset({
    uri: asset.uri,
    name: asset.name || asset.uri.split("/").pop() || `book-file-${Date.now()}`,
    mimeType: asset.mimeType || "",
  });
}
