import { useEffect, useState } from "react";
import { getBeds } from "../api/bedApi";

export default function BedManagement() {
  const [beds, setBeds] = useState([]);

  useEffect(() => {
    loadBeds();
  }, []);

  const loadBeds = async () => {
    const res = await getBeds();
    setBeds(res.data);
  };

  return (
    <div>
      <h2>Bed Management</h2>

      {beds.map((bed) => (
        <div key={bed.id}>
          <h4>{bed.ward_name} - Bed {bed.bed_number}</h4>
          <p>Status: {bed.status}</p>
        </div>
      ))}
    </div>
  );
}