import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/project/students",
});

export default api;
