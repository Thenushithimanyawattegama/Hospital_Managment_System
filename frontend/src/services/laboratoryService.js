import API from "./api";



export const getPatients = ()=>{

return API.get("/laboratory/patients");

};



export const getDoctors = ()=>{

return API.get("/laboratory/doctors");

};



export const addRequest=(data)=>{

return API.post("/laboratory/requests",data);

};



export const getRequests=()=>{

return API.get("/laboratory/requests");

};



export const addResult=(data)=>{

return API.post("/laboratory/results",data);

};



export const getReports=()=>{

return API.get("/laboratory/reports");

};