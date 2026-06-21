const { sql } = require("../config/db");

// Create engineer review
const addEngineerReview = async (req, res) => {
  const { FaxId, Notes, Decision } = req.body;

  try {
    const engineerId = req.user.id;

    await sql.query`
      INSERT INTO EngineerReviews (FaxId, Notes, Decision, ReviewedAt, engineerId)
      VALUES (${FaxId}, ${Notes}, ${Decision}, GETDATE(), ${engineerId})
    `;

    res.json({ message: "Review added successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  addEngineerReview
};