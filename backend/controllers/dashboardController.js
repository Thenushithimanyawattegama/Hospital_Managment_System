import db from "../config/db.js";

export const getDashboardData = async (req, res) => {
  try {
    const [[patients]] = await db.query(
      "SELECT COUNT(*) AS total FROM patients"
    );

    const [[requests]] = await db.query(
      "SELECT COUNT(*) AS total FROM laboratory_requests"
    );

    const [[results]] = await db.query(
      "SELECT COUNT(*) AS total FROM laboratory_results"
    );

    res.json({
      totalPatients: patients.total,
      totalRequests: requests.total,
      totalResults: results.total,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Dashboard loading failed",
    });
  }
};