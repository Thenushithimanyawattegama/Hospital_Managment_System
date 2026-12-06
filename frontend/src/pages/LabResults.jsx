import React, { useEffect, useState } from "react";
import { getRequests, addResult } from "../services/laboratoryService";

function LabResults() {
    const [requests, setRequests] = useState([]);
    const [form, setForm] = useState({
        request_id: "",
        result: "",
        status: "Completed"
    });

    useEffect(() => {
        loadRequests();
    }, []);

    const loadRequests = async () => {
        try {
            const res = await getRequests();
            setRequests(res.data || []);
        } catch (error) {
            console.error("Error loading:", error);
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const submit = async (e) => {
        e.preventDefault();

        // FIX: The backend controller looks for 'id', not 'request_id'
        const payload = {
            id: form.request_id, 
            result: form.result.trim(),
            status: form.status
        };

        try {
            await addResult(payload);
            alert("Result Saved Successfully");
            setForm({ request_id: "", result: "", status: "Completed" });
            loadRequests();
        } catch (error) {
            console.error("Submission Error:", error.response?.data);
            alert("Error: " + (error.response?.data?.error || "Check console"));
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-header bg-success text-white"><h3>Laboratory Results</h3></div>
                <div className="card-body">
                    <form onSubmit={submit}>
                        <label className="form-label">Select Laboratory Request</label>
                        <select className="form-control mb-3" name="request_id" value={form.request_id} onChange={handleChange} required>
                            <option value="">Select Request</option>
                            {requests.map((r) => (
                                <option key={r.id} value={r.id}>
                                    Request #{r.id} - {r.patient_name}
                                </option>
                            ))}
                        </select>

                        <label className="form-label">Enter Laboratory Result</label>
                        <textarea className="form-control mb-3" rows="5" name="result" value={form.result} onChange={handleChange} required />

                        <label className="form-label">Status</label>
                        <select className="form-control mb-3" name="status" value={form.status} onChange={handleChange}>
                            <option value="Pending">Pending</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>

                        <button type="submit" className="btn btn-success">Save Result</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default LabResults;