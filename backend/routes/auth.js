import express from "express";
import bcrypt from "bcryptjs";
import db from "../config/db.js"; // Adjust path to match your folder structure

const router = express.Router();

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // 1. Check if user exists
        const [users] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        const user = users[0];

        // 2. Fallback check for plain-text 
        let match = false;
        if (user.password && (user.password.startsWith('$2a$') || user.password.startsWith('$2b$'))) {
            match = await bcrypt.compare(password, user.password);
        } else {
            // Temporary check for plain text accounts
            match = (password === user.password);
        }

        if (!match) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        // 3. Send successful response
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
        console.error("Backend Login Error:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Internal server error" 
        });
    }
});

export default router;