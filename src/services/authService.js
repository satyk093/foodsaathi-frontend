import API from "./api";

export const loginUser = async (userData) => {
  try {
    const response = await API.post("/login", userData);
    return response;
  } catch (error) {
    throw error;
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await API.post("/register", userData);
    return response;
  } catch (error) {
    throw error;
  }
};