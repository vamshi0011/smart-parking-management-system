import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

export const loginUser = (data) => {
  return API.post("/auth/login", data);
};

export const createSlots = (slots) => {
  return API.post(`/parking/create-slots?totalSlots=${slots}`);
};

export const parkVehicle = (data) => {
  return API.post("/parking/park", data);
};

export const exitVehicle = (vehicleNumber) => {
  return API.post(`/parking/exit?vehicleNumber=${vehicleNumber}`);
};

export const getHistory = () => {
  return API.get("/parking/history");
};

export default API;