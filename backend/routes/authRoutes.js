import express from "express";
import bcrypt from "bcryptjs";
import db from "../config/db.js";

const router = express.Router();

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. මුලින්ම 'users' table එකේ පරිශීලකයා ඉන්නවාදැයි පරීක්ෂා කිරීම
        let [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
        let user = users[0];

        // 2. 'users' එකේ නැත්නම් Admin එකතු කරපු 'staff' table එකේ පරීක්ෂා කිරීම
        if (!user) {
            let [staffMembers] = await db.query("SELECT * FROM staff WHERE email = ?", [email]);
            if (staffMembers.length > 0) {
                const staff = staffMembers[0];
                // Frontend Dashboard එකට ගැලපෙන ලෙස දත්ත සකස් කිරීම
                user = {
                    id: staff.id,
                    name: staff.full_name,
                    email: staff.email,
                    password: staff.password,
                    role: staff.role // nurse, pharmacy, receptionist ආදී
                };
            }
        }

        // 3. පරිශීලකයෙක් සොයාගත නොහැකි නම්
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "පරිශීලකයා සොයාගත නොහැක (User not found)"
            });
        }

        // 4. Password එක පරීක්ෂා කිරීම (Bcrypt හෝ Plain Text සඳහා)
        let match = false;
        if (user.password && (user.password.startsWith('$2a$') || user.password.startsWith('$2b$'))) {
            match = await bcrypt.compare(password, user.password);
        } else {
            match = (password === user.password);
        }

        if (!match) {
            return res.status(401).json({
                success: false,
                message: "මුරපදය වැරදියි (Invalid password)"
            });
        }

        // 5. සාර්ථක නම් දත්ත Frontend එකට යැවීම
        return res.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

   } catch (error) {
    console.error("LOGIN ROUTE DETECTED ERROR:", error); // මේ රේඛාව එකතු කරන්න
    return res.status(500).json({ success: false, message: error.message });
}
});

export default router;