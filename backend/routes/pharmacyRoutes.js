import express from "express";
import db from "../config/db.js";

const router = express.Router();

// ==================== MEDICINES INVENTORY ROUTES ====================

// 1. Fetch all medicines (Includes description and image_url)
router.get("/medicines", async (req, res) => {
  try {
    const [rows] = await db.query(`SELECT id, name, category, quantity, price, expiry_date, description, image_url, created_at FROM medicines ORDER BY id DESC`);
    res.json(rows);
  } catch (err) {
    console.error("DATABASE FETCH MEDICINES ERROR:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 2. Add a new medicine (Captures description and image_url from request body)
router.post("/medicines", async (req, res) => {
  const { name, category, quantity, price, expiry_date, description, image_url } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO medicines (name, category, quantity, price, expiry_date, description, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, category || "General", quantity || 0, price || 0, expiry_date, description || "", image_url || ""]
    );
    res.json({ success: true, message: "Medicine added successfully", id: result.insertId });
  } catch (err) {
    console.error("DATABASE INSERT MEDICINE ERROR:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 3. Delete a medicine
router.delete("/medicines/:id", async (req, res) => {
  const medicineId = parseInt(req.params.id, 10);
  try {
    const [result] = await db.query(`DELETE FROM medicines WHERE id = ?`, [medicineId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "Medicine not found" });
    }
    res.json({ success: true, message: "Medicine deleted successfully" });
  } catch (err) {
    console.error("DATABASE DELETE MEDICINE ERROR:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});


// ==================== ORDERS MANAGEMENT ROUTES ====================

// 4. Fetch all orders (Admin/Pharmacy Panel)
router.get("/orders", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT id, patient_id, total, created_at, delivery_method, status FROM pharmacy_orders ORDER BY id DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error("DATABASE FETCH ORDERS ERROR:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 5. Fetch single order by ID
router.get("/orders/:orderId", async (req, res) => {
  const orderId = req.params.orderId;
  try {
    const [rows] = await db.query(
      `SELECT id, patient_id, total, delivery_method, status FROM pharmacy_orders WHERE id = ?`,
      [orderId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    res.json(rows[0]); 
  } catch (err) {
    console.error("FETCH SINGLE ORDER ERROR:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 6. Fetch all orders for a specific PATIENT (Order History)
router.get("/orders/patient/:patientId", async (req, res) => {
  const patientId = req.params.patientId;
  try {
    const [rows] = await db.query(
      `SELECT * FROM pharmacy_orders WHERE patient_id = ? ORDER BY id DESC`,
      [patientId]
    );
    res.json(rows);
  } catch (err) {
    console.error("FETCH PATIENT ORDERS ERROR:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 7. Checkout Execution Endpoint 
router.post("/checkout", async (req, res) => {
  const { patient_id, items, total, delivery_method } = req.body;

  try {
    const [order] = await db.query(
      `INSERT INTO pharmacy_orders (patient_id, total, delivery_method, status) VALUES (?, ?, ?, 'Processing Order')`,
      [patient_id || null, total, delivery_method || 'pickup']
    );

    const orderId = order.insertId;

    if (items && Array.isArray(items)) {
      for (const item of items) {
        await db.query(
          `INSERT INTO pharmacy_order_items (order_id, medicine_id, quantity, price) VALUES (?, ?, ?, ?)`,
          [orderId, item.id, item.quantity, item.price]
        );

        await db.query(
          `UPDATE medicines SET quantity = quantity - ? WHERE id = ?`,
          [item.quantity, item.id]
        );
      }
    }

    res.json({ success: true, message: "Order Saved Successfully", id: orderId });
  } catch (err) {
    console.error("DATABASE CHECKOUT WRITING CRASH LOG:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// 8. Update order status
router.put("/orders/:orderId", async (req, res) => {
  const { status } = req.body;
  const orderId = parseInt(req.params.orderId, 10);
  
  try {
    const [result] = await db.query(`UPDATE pharmacy_orders SET status = ? WHERE id = ?`, [status, orderId]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "No match for Order Id" });
    }
    res.json({ success: true, message: "Status state modified successfully" });
  } catch (err) {
    console.error("STATUS STATE UPDATE CRASH LOG:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;