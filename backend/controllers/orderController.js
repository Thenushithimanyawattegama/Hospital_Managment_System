// POST /api/pharmacy/orders
app.post("/api/pharmacy/orders", (req, res) => {
  const { patient_id, total, delivery_method, status } = req.body;

  // Database එකේ ඇති columns වලට පමණක් data ඇතුලත් කිරීම
  const query = "INSERT INTO pharmacy_orders (patient_id, total, delivery_method, status) VALUES (?, ?, ?, ?)";
  
  db.query(query, [patient_id, total, delivery_method, status], (err, result) => {
    if (err) {
      console.error("Database Insert Error:", err);
      return res.status(500).json({ error: "Failed to save order to database" });
    }
    
    // සාර්ථකව insert වූ පසු database එකෙන් ලැබුණු auto-increment ID එක (insertId) ආපසු යැවීම
    res.json({ 
      id: result.insertId, // මෙය තමයි ප්‍රධානම දේ!
      patient_id, 
      total, 
      delivery_method, 
      status 
    });
  });
});