import axios from "axios";

const API = "http://localhost:5000/api/beds";

export const getBeds = () => axios.get(API);

export const getAvailableBeds = () =>
  axios.get(`${API}/available`);

export const updateBed = (id, data) =>
  axios.put(`${API}/${id}`, data);