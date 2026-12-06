import axios from "axios";

const API = "http://localhost:5000/api/emergency";

export const createEmergency = (data) =>
  axios.post(API, data);

export const assignBed = (data) =>
  axios.put(`${API}/assign`, data);