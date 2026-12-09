
import axios from "axios";

const API = axios.create({
  baseURL: "https://careermate-java-backend.onrender.com/api",
});

export const analyzeResume = (file) => {
  const token = sessionStorage.getItem("authToken");

  const formData = new FormData();
  formData.append("resume", file);

  const headers = {};

  // Attach JWT only when the user is logged in.
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return API.post("/resume/analyze", formData, {
    headers,
  });
};
