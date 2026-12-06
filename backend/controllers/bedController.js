import db from "../config/db.js";

// Get all beds
export const getBeds = (req, res) => {
  db.query("SELECT * FROM beds", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Update bed status
export const updateBed = (req, res) => {
  const { id } = req.params;
  const { status, patient_id } = req.body;

  db.query(
    "UPDATE beds SET status=?, patient_id=? WHERE id=?",
    [status, patient_id, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Bed updated successfully" });
    }
  );
};

// Get available beds only
export const getAvailableBeds = (req, res) => {
  db.query(
    "SELECT * FROM beds WHERE status='available'",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};