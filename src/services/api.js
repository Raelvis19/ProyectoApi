import axios from "axios";

const api = axios.create({
  baseURL: "https://api.restful-api.dev",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

"Esta es una prueba para github"