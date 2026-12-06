import { useEffect, useState } from "react";
import API from "../services/api";

export default function Pharmacy() {
  const [medicines, setMedicines] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [selectedMedicineDetails, setSelectedMedicineDetails] = useState(null); // For modal/details view

  // Fetch medicines from the API
  const loadMedicines = async () => {
    try {
      const res = await API.get("/pharmacy/medicines");
      setMedicines(res.data);
      
      const initialQuantities = {};
      res.data.forEach((m) => {
        initialQuantities[m.id] = m.quantity > 0 ? 1 : 0;
      });
      setQuantities(initialQuantities);
    } catch (err) {
      console.error("Error fetching medicines:", err);
    }
  };

  useEffect(() => {
    loadMedicines();
  }, []);

  const handleIncrement = (id, maxStock) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.min((prev[id] || 1) + 1, maxStock),
    }));
  };

  const handleDecrement = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max((prev[id] || 1) - 1, 1),
    }));
  };

  const addToCart = (medicine) => {
    const selectedQty = quantities[medicine.id] || 1;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const exist = cart.find((item) => item.id === medicine.id);
    const currentCartQty = exist ? exist.quantity : 0;

    if (currentCartQty + selectedQty > medicine.quantity) {
      const remainingAllowed = medicine.quantity - currentCartQty;
      alert(
        remainingAllowed > 0
          ? `You already have ${currentCartQty} in your cart. You can only add ${remainingAllowed} more.`
          : `You already have the maximum available stock (${medicine.quantity}) in your cart.`
      );
      return;
    }

    if (exist) {
      exist.quantity += selectedQty;
    } else {
      cart.push({
        id: medicine.id,
        name: medicine.name,
        price: medicine.price,
        quantity: selectedQty,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`Added ${selectedQty}x ${medicine.name} to cart!`);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>💊 Available Medicines</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {medicines.map((m) => {
          const selectedQty = quantities[m.id] || 0;
          const isOutOfStock = m.quantity <= 0;

          return (
            <div
              key={m.id}
              style={{
                background: "white",
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                width: "250px",
                border: isOutOfStock ? "1px solid #ffcccc" : "1px solid #eee",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}
            >
              <div>
                {/* Medicine Image */}
                <div style={{ width: "100%", height: "140px", background: "#f1f5f9", borderRadius: "8px", overflow: "hidden", marginBottom: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {m.image_url ? (
                    <img 
                      src={m.image_url} 
                      alt={m.name} 
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      onError={(e) => { e.target.src = "https://via.placeholder.com/250x140?text=No+Image"; }}
                    />
                  ) : (
                    <span style={{ color: "#94a3b8", fontSize: "14px" }}>No Image</span>
                  )}
                </div>

                <h3>{m.name}</h3>
                <p style={{ margin: "5px 0" }}><strong>Category:</strong> {m.category}</p>
                <p style={{ margin: "5px 0" }}><strong>Price:</strong> Rs {m.price}</p>
                
                {/* Short Description Preview */}
                <p style={{ margin: "5px 0", fontSize: "13px", color: "#64748b" }}>
                  {m.description 
                    ? (m.description.length > 50 ? m.description.substring(0, 50) + "..." : m.description) 
                    : "No description provided."}
                </p>

                {/* View Details Button to open Modal */}
                {m.description && (
                  <button 
                    onClick={() => setSelectedMedicineDetails(m)}
                    style={{ background: "none", border: "none", color: "#007bff", padding: 0, cursor: "pointer", fontSize: "12px", marginBottom: "8px", textDecoration: "underline" }}
                  >
                    View Full Description
                  </button>
                )}

                <p style={{ margin: "5px 0" }}>
                  <strong>Available:</strong>{" "}
                  {isOutOfStock ? (
                    <span style={{ color: "red", fontWeight: "bold" }}>Out of Stock</span>
                  ) : (
                    m.quantity
                  )}
                </p>
              </div>

              <div>
                {/* Quantity Selector Layer (+ / -) */}
                {!isOutOfStock && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      margin: "10px 0",
                      background: "#f8f9fa",
                      padding: "5px 10px",
                      borderRadius: "5px",
                    }}
                  >
                    <button
                      onClick={() => handleDecrement(m.id)}
                      disabled={selectedQty <= 1}
                      style={{ padding: "5px 10px", cursor: "pointer" }}
                    >
                      -
                    </button>
                    <span style={{ fontWeight: "bold" }}>{selectedQty}</span>
                    <button
                      onClick={() => handleIncrement(m.id, m.quantity)}
                      disabled={selectedQty >= m.quantity}
                      style={{ padding: "5px 10px", cursor: "pointer" }}
                    >
                      +
                    </button>
                  </div>
                )}

                {/* Action Button */}
                <button
                  disabled={isOutOfStock}
                  onClick={() => addToCart(m)}
                  style={{
                    backgroundColor: isOutOfStock ? "#ccc" : "#007bff",
                    color: "white",
                    border: "none",
                    padding: "10px 12px",
                    borderRadius: "5px",
                    cursor: isOutOfStock ? "not-allowed" : "pointer",
                    width: "100%",
                    fontWeight: "bold",
                  }}
                >
                  {isOutOfStock ? "Out of Stock" : `Buy ${selectedQty} Item(s)`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Popup Modal for Full Description Details */}
      {selectedMedicineDetails && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ background: "white", padding: "25px", borderRadius: "10px", width: "400px", maxWidth: "90%", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" }}>
            <h3>{selectedMedicineDetails.name}</h3>
            {selectedMedicineDetails.image_url && (
              <img src={selectedMedicineDetails.image_url} alt="" style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: "6px", marginBottom: "10px" }} />
            )}
            <p><strong>Category:</strong> {selectedMedicineDetails.category}</p>
            <p><strong>Price:</strong> Rs {selectedMedicineDetails.price}</p>
            <p><strong>Detailed Notes / Description:</strong></p>
            <p style={{ background: "#f8fafc", padding: "10px", borderRadius: "5px", border: "1px solid #e2e8f0", fontSize: "14px" }}>
              {selectedMedicineDetails.description}
            </p>
            <button 
              onClick={() => setSelectedMedicineDetails(null)}
              style={{ background: "#334155", color: "white", border: "none", padding: "8px 15px", borderRadius: "5px", cursor: "pointer", width: "100%", marginTop: "10px" }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}