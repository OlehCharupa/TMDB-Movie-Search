import { API } from "../constants";

export const getImageUrl = (path: string, size = "w500") => {
  return `${API.IMAGE_BASE_URL}/${size}${path}`;
};