
import axios from "axios";

const api = axios.create({
  baseURL: 'https://mern-skill-backend.onrender.com',
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
