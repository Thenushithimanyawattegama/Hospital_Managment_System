import express from "express";
import db from "../config/db.js";

const router = express.Router();


// ================= REGISTER =================

router.post("/register", async (req,res)=>{

    try{

        const {
            name,
            email,
            password,
            phone,
            address
        } = req.body;



        if(!name || !email || !password){

            return res.status(400).json({

                success:false,
                message:"Name Email Password required"

            });

        }



        const [check] = await db.query(

            "SELECT * FROM patients WHERE email=?",

            [email]

        );



        if(check.length > 0){

            return res.status(400).json({

                success:false,
                message:"Email already exists"

            });

        }




        await db.query(

            `
            INSERT INTO patients
            (
            name,
            email,
            password,
            phone,
            address
            )
            VALUES(?,?,?,?,?)
            `,

            [
                name,
                email,
                password,
                phone || null,
                address || null
            ]

        );



        res.json({

            success:true,

            message:"Patient registered successfully"

        });



    }
    catch(error){

        console.log(error);


        res.status(500).json({

            success:false,

            message:"Server Error"

        });

    }

});





// ================= LOGIN =================


router.post("/login", async(req,res)=>{


try{


const {
    email,
    password
}=req.body;



const [rows]=await db.query(

    "SELECT * FROM patients WHERE email=?",

    [email]

);



if(rows.length===0){


return res.status(401).json({

    success:false,
    message:"Invalid Email"

});


}



const patient=rows[0];



if(patient.password !== password){


return res.status(401).json({

    success:false,
    message:"Invalid Password"

});


}




res.json({

success:true,

message:"Login Successful",

user:{


id:patient.id,

name:patient.name,

email:patient.email,

phone:patient.phone,

address:patient.address,

role:"patient"


}


});



}
catch(error){


console.log(error);


res.status(500).json({

success:false,

message:"Server Error"

});


}



});



export default router;