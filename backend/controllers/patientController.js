import db from "../config/db.js";


// ================= REGISTER =================

export const registerPatient = (req,res)=>{

    const {
        name,
        email,
        password
    } = req.body;


    if(!name || !email || !password){

        return res.status(400).json({

            success:false,
            message:"All fields are required"

        });

    }



    const sql =
    "INSERT INTO patients(name,email,password) VALUES(?,?,?)";



    db.query(

        sql,

        [
            name,
            email,
            password
        ],

        (err,result)=>{


            if(err){

                console.log(err);

                return res.status(500).json({

                    success:false,
                    message:"Database Error"

                });

            }



            res.json({

                success:true,

                message:"Patient Registered Successfully"

            });



        }

    );


};




// ================= LOGIN =================


export const loginPatient = (req,res)=>{


    const {
        email,
        password
    } = req.body;



    console.log(
        "Patient Login:",
        email,
        password
    );



    const sql =
    "SELECT * FROM patients WHERE email=? AND password=?";



    db.query(

        sql,

        [
            email,
            password
        ],

        (err,result)=>{


            if(err){

                console.log(err);


                return res.status(500).json({

                    success:false,

                    message:"Database Error"

                });


            }



            console.log(
                "DATABASE RESULT:",
                result
            );



            if(result.length===0){


                return res.status(401).json({

                    success:false,

                    message:"Invalid Email or Password"

                });


            }



            const patient=result[0];



            res.json({

                success:true,

                message:"Login Successful",


                patient:{


                    id:patient.id,


                    name:patient.name,


                    email:patient.email,


                    role:"patient"


                }


            });



        }

    );



};