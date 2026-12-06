import db from "../config/db.js";


// ================= USER LOGIN =================

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;


        if(!email || !password){
            return res.status(400).json({
                success:false,
                message:"Email and password required"
            });
        }


        const [rows] = await db.query(
            `
            SELECT *
            FROM users
            WHERE email = ?
            AND password = ?
            `,
            [
                email,
                password
            ]
        );


        if(rows.length === 0){

            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });

        }


        const user = rows[0];


        res.json({

            success:true,

            user:user

        });



    }catch(error){

        console.log(error);

        res.status(500).json({

            success:false,
            message:error.message

        });

    }

};