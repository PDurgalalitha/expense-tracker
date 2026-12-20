import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});


export const GET = (url) => {
  return api.get(url);
};

export const POST = (url, body = {}) => {
  return api.post(url, body);
};

export const PUT = (url, body = {}) => {
  return api.put(url, body);
};

export const DELETE = (url) => {
  return api.delete(url);
};