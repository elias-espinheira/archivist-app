import { api } from "./api";

export async function uploadCoverImage(uri) {
  const filename = uri.split("/").pop() || `cover-${Date.now()}.jpg`;
  const extension = filename.split(".").pop()?.toLowerCase();
  const type = extension === "png" ? "image/png" : "image/jpeg";

  const formData = new FormData();
  formData.append("cover", {
    uri,
    name: filename,
    type,
  });

  const response = await api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}
