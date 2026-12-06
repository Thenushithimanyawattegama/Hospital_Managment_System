import express from "express";
import db from "../config/db.js";

const router = express.Router();

/*
CREATE ORDER
POST /api/pharmacy/checkout
*/
router.post("/checkout", async (req, res) => {
  const { patient_id, items, total } = req.body;

  try {
    if (!patient_id) {
      return res.status(400).json({
        success: false,
        message: "Patient ID required",
      });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    // Save order
    const [orderResult] = await db.query(
      `
      INSERT INTO pharmacy_orders
      (patient_id,total)
      VALUES (?,?)
      `,
      [patient_id, total]
    );

    const orderId = orderResult.insertId;

    // Save order items
    for (const item of items) {
      await db.query(
        `
        INSERT INTO pharmacy_order_items
        (order_id, medicine_id, quantity, price)
        VALUES (?,?,?,?)
        `,
        [
          orderId,
          item.id,
          item.quantity,
          item.price,
        ]
      );

      // Reduce stock
      await db.query(
        `
        UPDATE medicines
        SET quantity = quantity - ?
        WHERE id = ?
        `,
        [item.quantity, item.id]
      );
    }

    res.json({
      success: true,
      message: "Order Created Successfully",
      orderId,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Checkout Failed",
    });
  }
});

/*
GET PATIENT ORDERS
*/
router.get("/orders/:patientId", async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT *
      FROM pharmacy_orders
      WHERE patient_id=?
      ORDER BY id DESC
      `,
      [req.params.patientId]
    );

    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

export default router;