import axios from "axios";

const API_BASE_URL = "http://localhost:5000";

export const analyzePlantImage = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  try {
    const response = await axios.post(`${API_BASE_URL}/analyze`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};

export const getHeatmapUrl = (heatmapPath) => {
  return `${API_BASE_URL}${heatmapPath}`;
};
