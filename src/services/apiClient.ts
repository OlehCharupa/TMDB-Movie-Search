import axios from "axios";
import { API } from "../constants";

export const apiClient = axios.create({
  baseURL: API.BASE_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_JWT}`,
    "Content-Type": "application/json",
  },
});