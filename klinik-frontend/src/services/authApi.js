import axios from "axios";

const API_URL = "http://localhost:5059/api/auth";

export const loginApi = (data) => {
  return axios.post(`${API_URL}/login`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};
