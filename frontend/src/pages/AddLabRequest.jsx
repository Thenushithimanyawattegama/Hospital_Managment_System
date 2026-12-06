import React, {useEffect, useState} from "react";

import {
    getPatients,
    getDoctors,
    addRequest
} from "../services/laboratoryService";


function AddLabRequest(){


const [patients,setPatients] = useState([]);

const [doctors,setDoctors] = useState([]);



const [form,setForm] = useState({

    patient_id:"",
    patient_name:"",
    doctor_name:"",
    test_name:""

});





useEffect(()=>{


    loadPatients();

    loadDoctors();


},[]);







// ============================
// LOAD PATIENTS
// ============================

const loadPatients = async()=>{


try{


const res = await getPatients();


console.log(
"PATIENTS:",
res.data
);


setPatients(res.data || []);



}
catch(error){


console.log(
error.response?.data || error.message
);


}


};







// ============================
// LOAD DOCTORS
// ============================

const loadDoctors = async()=>{


try{


const res = await getDoctors();


console.log(
"DOCTORS:",
res.data
);


setDoctors(res.data || []);



}
catch(error){


console.log(
error.response?.data || error.message
);


}


};








// ============================
// SAVE REQUEST
// ============================

const submit = async(e)=>{


e.preventDefault();



if(
!form.patient_id ||
!form.doctor_name ||
!form.test_name
){


alert(
"Please fill all fields"
);


return;


}




try{


console.log(
"SENDING DATA:",
form
);



const res = await addRequest(form);



console.log(
res.data
);



alert(
"Laboratory Request Added Successfully"
);




setForm({

patient_id:"",
patient_name:"",
doctor_name:"",
test_name:""

});



}
catch(error){


console.log(
error.response?.data || error.message
);


alert(
"Failed to add laboratory request"
);


}



};








return(


<div className="container mt-4">


<div className="card shadow">


<div className="card-header bg-primary text-white">


<h3>

Add Laboratory Request

</h3>


</div>





<div className="card-body">



<form onSubmit={submit}>






{/* PATIENT */}


<label className="form-label">

Select Patient

</label>


<select

className="form-control mb-3"

value={form.patient_id}

onChange={(e)=>{


const selected = patients.find(

p=>p.id == e.target.value

);



setForm({

...form,

patient_id:e.target.value,

patient_name:selected.name

});


}}


>


<option value="">

Select Patient

</option>



{

patients.map((p)=>(


<option

key={p.id}

value={p.id}

>

{p.name}

</option>



))


}


</select>









{/* DOCTOR */}


<label className="form-label">

Select Doctor

</label>



<select


className="form-control mb-3"


value={form.doctor_name}



onChange={(e)=>


setForm({

...form,

doctor_name:e.target.value


})


}


>


<option value="">


Select Doctor


</option>



{

doctors.map((d)=>(


<option

key={d.id}

value={d.doctor_name}

>


{d.doctor_name}


</option>


))


}



</select>








{/* TEST NAME */}


<label className="form-label">

Test Name

</label>


<input


type="text"


className="form-control mb-3"


placeholder="Enter Test Name"


value={form.test_name}



onChange={(e)=>


setForm({

...form,

test_name:e.target.value


})


}


/>







<button

type="submit"

className="btn btn-primary"


>


Save Request


</button>




</form>



</div>


</div>


</div>


);


}


export default AddLabRequest;