import API from "./api";

// Auth Endpoint
export const loginUser = (credentials) => {
  return API.post("/auth/login", credentials);
};

// Laboratory Endpoints
export const getPatients = () => API.get("/laboratory/patients");
export const getDoctors = () => API.get("/laboratory/doctors");
export const addRequest = (data) => API.post("/laboratory/requests", data);
export const getRequests = () => API.get("/laboratory/requests");
export const addResult = (data) => API.post("/laboratory/results", data);
export const getReports = () => API.get("/laboratory/reports");