import { useState, useEffect } from "react";
import API from "../services/api";

export default function IssuePrescription() {
  const [medicines, setMedicines] = useState([]);
  const [items, setItems] = useState([]);

  useEffect(() => {
    API.get("/pharmacy/medicines").then(res => setMedicines(res.data));
  }, []);

  const addItem = () => {
    setItems([...items, { medicine_id: "", quantity: 1 }]);
  };

  const submit = async () => {
    await API.post("/pharmacy/prescription", {
      patient_name: "Test Patient",
      doctor_name: "Dr. Silva",
      items
    });
    alert("Prescription issued!");
  };

  return (
    <div>
      <h2>Issue Prescription</h2>

      {items.map((item, index) => (
        <div key={index}>
          <select onChange={e => {
            const newItems = [...items];
            newItems[index].medicine_id = e.target.value;
            setItems(newItems);
          }}>
            <option>Select Medicine</option>
            {medicines.map(m => (
              <option value={m.id}>{m.name}</option>
            ))}
          </select>

          <input type="number" min="1"
            onChange={e => {
              const newItems = [...items];
              newItems[index].quantity = e.target.value;
              setItems(newItems);
            }}
          />
        </div>
      ))}

      <button onClick={addItem}>Add Medicine</button>
      <button onClick={submit}>Submit</button>
    </div>
  );
}