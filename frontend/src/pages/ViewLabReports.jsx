import React, { useEffect, useState } from "react";
import { getRequests } from "../services/laboratoryService";

function ViewLabReports() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const res = await getRequests();
            setReports(res.data || []);
        } catch (error) {
            console.error("Error fetching reports:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow">
                <div className="card-header bg-primary text-white">
                    <h3>Laboratory Reports History</h3>
                </div>
                <div className="card-body">
                    {loading ? (
                        <p>Loading reports...</p>
                    ) : (
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Patient</th>
                                    <th>Result</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reports.map((r) => (
                                    <tr key={r.id}>
                                        <td>{r.id}</td>
                                        <td>{r.patient_name}</td>
                                        <td>{r.result || "N/A"}</td>
                                        <td>
                                            <span className={`badge ${r.status === 'Completed' ? 'bg-success' : 'bg-warning'}`}>
                                                {r.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ViewLabReports;