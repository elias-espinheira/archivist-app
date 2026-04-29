import axios from "axios";

export const API_URL = process.env.EXPO_PUBLIC_API_URL;

export const ASSET_URL =
  process.env.EXPO_PUBLIC_ASSET_URL ||
  (API_URL ? API_URL.replace(/\/api\/?$/, "") : undefined);

if (!API_URL) {
  throw new Error("EXPO_PUBLIC_API_URL is required. Point it to your deployed backend.");
}

export const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});
