import db from "../config/db.js";


// ===============================
// ADD SLOT
// ===============================

export const addSlot = async (req,res)=>{

    try{

        const {
            doctor_id,
            slot_date,
            slot_time
        } = req.body;


        if(!doctor_id || !slot_date || !slot_time){

            return res.status(400).json({
                message:"All fields required"
            });

        }


        const [result] = await db.query(

            `
            INSERT INTO doctor_slots
            (
            doctor_id,
            slot_date,
            slot_time,
            is_booked
            )

            VALUES(?,?,?,?)
            `,

            [
                doctor_id,
                slot_date,
                slot_time,
                0
            ]

        );


        res.status(200).json({

            success:true,
            message:"Slot Added Successfully",
            id:result.insertId

        });



    }catch(error){

        console.log("ADD SLOT ERROR:",error);


        res.status(500).json({

            message:error.message

        });

    }

};




// ===============================
// GET DOCTOR SLOTS
// ===============================


export const getDoctorSlots = async(req,res)=>{


    try{


        const doctorId=req.params.id;


        const [rows]=await db.query(

            `
            SELECT *
            FROM doctor_slots
            WHERE doctor_id=?
            AND is_booked=0
            ORDER BY slot_date,slot_time
            `,

            [
                doctorId
            ]

        );


        res.json(rows);



    }catch(error){

        console.log(error);

        res.status(500).json({

            message:error.message

        });

    }


};