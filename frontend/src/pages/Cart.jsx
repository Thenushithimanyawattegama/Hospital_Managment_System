import { useState } from "react";
import API from "../services/api";

export default function Cart({ onOrderCreated }) {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );
  const [deliveryMethod, setDeliveryMethod] = useState("pickup"); 

  const user = JSON.parse(localStorage.getItem("user"));
  const DELIVERY_PRICE = cart.length > 0 && deliveryMethod === "delivery" ? 350 : 0;

  const removeItem = (id) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const medicineTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const grandTotal = medicineTotal + DELIVERY_PRICE;

  const checkout = async () => {
    try {
      const initialStatus = deliveryMethod === "delivery" ? "Processing Order" : "Ready for Pickup";
      const tempAssignedId = "ORD-" + Math.floor(Math.random() * 90000 + 10000);

      const orderPayload = {
        id: tempAssignedId,
        orderId: tempAssignedId,
        patient_id: user?.id || "PATIENT_01",
        items: cart,
        delivery_method: deliveryMethod,
        medicine_total: medicineTotal,
        delivery_price: DELIVERY_PRICE,
        total: grandTotal,
        status: initialStatus
      };

      let finalOrderPayload = { ...orderPayload };

      try {
        const res = await API.post("/pharmacy/checkout", orderPayload);
        // 🔥 FIX: Backend එකෙන් සැබෑ Database Auto-increment ID එක ලැබුණොත් එය assign කරගනී
        if (res.data && res.data.id) {
          finalOrderPayload.id = res.data.id;
          finalOrderPayload.orderId = res.data.id;
        }
      } catch (apiErr) {
        console.warn("Backend API not storing orders yet. Storing locally instead.", apiErr);
      }

      const existingOrders = JSON.parse(localStorage.getItem("db_orders")) || [];
      existingOrders.push(finalOrderPayload);
      localStorage.setItem("db_orders", JSON.stringify(existingOrders));

      alert("Order Successfully Created!");
      
      localStorage.removeItem("cart");
      setCart([]);

      // Bubble real order payload out to dashboard container view
      if (onOrderCreated) {
        onOrderCreated(finalOrderPayload);
      }
    } catch (err) {
      console.error(err);
      alert("Checkout Failed");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h2>🛒 Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={{ background: "white", padding: 15, margin: "10px 0", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
            <h3>{item.name}</h3>
            <p>Quantity : {item.quantity}</p>
            <p>Price : Rs {item.price}</p>
            <button onClick={() => removeItem(item.id)} style={{ color: "red", cursor: "pointer", background: "none", border: "none" }}>Remove</button>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <div style={{ background: "#f8f9fa", padding: "15px", borderRadius: "8px", marginTop: "20px", border: "1px solid #e2e8f0" }}>
          <h4 style={{ marginTop: 0 }}>Choose Delivery Method:</h4>
          <label style={{ marginRight: "20px", cursor: "pointer", fontWeight: "bold" }}>
            <input type="radio" name="deliveryMethod" value="pickup" checked={deliveryMethod === "pickup"} onChange={() => setDeliveryMethod("pickup")} /> Store Pickup (Free)
          </label>
          <label style={{ cursor: "pointer", fontWeight: "bold" }}>
            <input type="radio" name="deliveryMethod" value="delivery" checked={deliveryMethod === "delivery"} onChange={() => setDeliveryMethod("delivery")} /> Home Delivery (+ Rs 350)
          </label>
        </div>
      )}

      {cart.length > 0 && (
        <div style={{ marginTop: "20px", borderTop: "1px solid #ccc", paddingTop: "10px" }}>
          <p>Medicine Total: Rs {medicineTotal}</p>
          <p>Delivery Fee: Rs {DELIVERY_PRICE}</p>
          <h3 style={{ color: "#28a745" }}>Grand Total : Rs {grandTotal}</h3>
        </div>
      )}

      <button
        onClick={checkout}
        disabled={cart.length === 0}
        style={{
          backgroundColor: cart.length === 0 ? "#ccc" : "#28a745",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "6px",
          fontWeight: "bold",
          cursor: cart.length === 0 ? "not-allowed" : "pointer",
          marginTop: "15px",
          width: "100%",
          fontSize: "16px"
        }}
      >
        Checkout Order
      </button>
    </div>
  );
}