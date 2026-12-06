import { useEffect, useState } from "react";
import API from "../services/api";

export default function OrderHistory({ patientId }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    // Fallback to localStorage if patientId prop isn't passed
    const storedUser = JSON.parse(localStorage.getItem("user")) || {};
    const activeId = patientId || storedUser.id || storedUser._id;

    if (activeId) {
      loadOrders(activeId);
    }
  }, [patientId]);

  const loadOrders = async (id) => {
    try {
      const res = await API.get(`/pharmacy/orders/${id}`);
      // Ensure it handles different response structures if wrapped in an object
      const data = res.data?.orders || res.data?.data || res.data;
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  return (
    <div>
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No Orders Found</p>
      ) : (
        orders.map((order) => (
          <div key={order.id || order._id} className="card p-3 mb-2">
            <h5>Order #{order.id || order._id}</h5>
            <p>Total: Rs. {order.total}</p>
            <p>
              Date: {order.created_at ? new Date(order.created_at).toLocaleString() : "N/A"}
            </p>
          </div>
        ))
      )}
    </div>
  );
}