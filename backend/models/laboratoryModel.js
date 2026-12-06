import db from "../config/db.js";



// ================================
// GET PATIENTS
// ================================

export const getPatients = async()=>{


const [rows] = await db.query(`

SELECT

id,
name

FROM patients

ORDER BY id DESC

`);


return rows;


};






// ================================
// GET DOCTORS
// ================================

export const getDoctors = async()=>{


const [rows] = await db.query(`


SELECT

id,

full_name AS doctor_name


FROM doctor_register


WHERE status='approved'


ORDER BY id DESC


`);



return rows;


};







// ================================
// ADD REQUEST
// ================================

export const addRequest = async(data)=>{


const {

patient_id,
patient_name,
doctor_name,
test_name

}=data;



const [result] = await db.query(`


INSERT INTO laboratory_requests


(
patient_id,
patient_name,
doctor_name,
test_name,
status,
request_date
)


VALUES

(?,?,?,?, 'Pending', CURRENT_TIMESTAMP)


`,
[

patient_id,
patient_name,
doctor_name,
test_name

]);



return result;


};









// ================================
// GET REQUESTS
// ================================

export const getAllRequests = async()=>{


const [rows] = await db.query(`


SELECT


lr.id,

lr.patient_id,

lr.patient_name,

lr.doctor_name,

lr.test_name,

lr.status,

lr.result,

lr.request_date



FROM laboratory_requests lr



ORDER BY lr.id DESC



`);



return rows;


};









// ================================
// ADD RESULT
// ================================

export const addLabResult = async(data)=>{


const {

request_id,
result,
status

}=data;



const [response] = await db.query(`


UPDATE laboratory_requests


SET


result=?,

status=?


WHERE id=?



`,
[

result,

status,

request_id

]);



return response;


};









// ================================
// GET REPORTS
// ================================

export const getLabReports = async()=>{


const [rows] = await db.query(`


SELECT


lr.id,

lr.patient_name,

lr.doctor_name,

lr.test_name,

lr.status,

lr.result,

lr.request_date



FROM laboratory_requests lr



ORDER BY lr.id DESC



`);



return rows;


};