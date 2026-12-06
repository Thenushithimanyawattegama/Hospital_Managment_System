import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";


export default function DoctorLogin(){


const navigate = useNavigate();


const [form,setForm]=useState({

    email:"",
    password:""

});


const [error,setError]=useState("");

const [loading,setLoading]=useState(false);



const handleChange=(e)=>{

setForm({

    ...form,

    [e.target.name]:e.target.value

});


};




const handleSubmit=async(e)=>{


e.preventDefault();


setError("");

setLoading(true);



try{


const res = await API.post(
    "/doctors/login",
    form
);



console.log(
    "DOCTOR LOGIN:",
    res.data
);



const doctor=res.data.doctor;



if(!doctor){

    throw new Error(
        "Doctor data not received"
    );

}




localStorage.clear();



// common user

const user={

    id:doctor.id,

    name:doctor.full_name,

    email:doctor.email,

    role:"doctor"

};




// save user

localStorage.setItem(

"user",

JSON.stringify(user)

);



// save doctor

localStorage.setItem(

"doctor",

JSON.stringify(doctor)

);



// IMPORTANT

localStorage.setItem(

"name",

doctor.full_name

);



localStorage.setItem(

"doctorId",

doctor.id

);



// token

localStorage.setItem(

"token",

res.data.token || "doctor-token"

);



alert(
"Doctor Login Successful"
);



navigate(
"/doctor-dashboard",
{
replace:true
}
);



}

catch(err){


console.log(err);


setError(

err.response?.data?.message ||

"Login Failed"

);


}


finally{


setLoading(false);


}


};




return(

<div className="container mt-5">


<div className="card shadow p-4 mx-auto"

style={{
maxWidth:"450px"
}}

>


<h2 className="text-center mb-4">

👨‍⚕️ Doctor Login

</h2>




{
error &&

<div className="alert alert-danger">

{error}

</div>

}




<form onSubmit={handleSubmit}>


<div className="mb-3">


<label>

Email

</label>


<input

type="email"

className="form-control"

name="email"

value={form.email}

onChange={handleChange}

required

/>


</div>





<div className="mb-3">


<label>

Password

</label>



<input

type="password"

className="form-control"

name="password"

value={form.password}

onChange={handleChange}

required

/>


</div>





<button

className="btn btn-primary w-100"

disabled={loading}

>

{

loading ?

"Logging..." :

"Login"

}


</button>



</form>




<hr/>


<p className="text-center">

Don't have account?

<Link to="/doctor-register">

 Register

</Link>


</p>



</div>


</div>


);


}