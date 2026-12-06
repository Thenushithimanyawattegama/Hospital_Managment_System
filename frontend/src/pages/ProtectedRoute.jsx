import { Navigate } from "react-router-dom";


export default function ProtectedRoute({

    children,
    allowedRole

}){


    const userData = localStorage.getItem("user");


    // User not logged in
    if(!userData){

        return (

            <Navigate 
                to="/login"
                replace
            />

        );

    }



    let user;


    try{


        user = JSON.parse(userData);


    }
    catch(error){


        localStorage.removeItem("user");


        return (

            <Navigate
                to="/login"
                replace
            />

        );


    }



    // Check role permission

    if(
        !allowedRole.includes(user.role)
    ){


        return (

            <Navigate
                to="/login"
                replace
            />

        );


    }



    return children;


}