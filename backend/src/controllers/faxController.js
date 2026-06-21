const { sql } = require("../config/db");

// ==========================
// CREATE FAX
// ==========================
const createFax = async (req, res) => {

    console.log("USER:", req.user);
    console.log("BODY:", req.body);

    const role = req.user.role;
    const userId = req.user.id;

    // 🚫 BLOCK NON-MAKTAB USERS
    if (role !== "maktab") {
        return res.status(403).json({
            message: "Only Maktab el Motaba3a can create faxes"
        });
    }

    const {
        faxNumber,
        subject,
        description,
        attachmentPath
    } = req.body;

    try {

        await sql.query`
            INSERT INTO Faxes
            (
                FaxNumber,
                Subject,
                Description,
                Status,
                AttachmentPath,
                CreatedBy
            )
            VALUES
            (
                ${faxNumber},
                ${subject},
                ${description},
                'Pending',
                ${attachmentPath},
                ${userId}
            )
        `;

        return res.status(201).json({
            message: "Fax created successfully"
        });

    } catch (error) {

        console.log("CREATE FAX ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};


// ==========================
// GET FAXES
// ==========================
const getFaxes = async (req, res) => {

    const userId = req.user.id;
    const role = req.user.role;

    try {

        let result;

        // 🟢 Maktab el motaba3a → only sees what they created
        if (role === "maktab") {

            result = await sql.query`
                SELECT *
                FROM Faxes
                WHERE CreatedBy = ${userId}
                ORDER BY Id DESC
            `;

        }

        // 🔵 Kbeer el mohandeseen → sees ALL incoming faxes
        else if (role === "kbeer") {

            result = await sql.query`
                SELECT *
                FROM Faxes
                ORDER BY Id DESC
            `;

        }

        else {
            return res.status(403).json({
                message: "Unauthorized role"
            });
        }

        res.status(200).json(result.recordset);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// ==========================
// UPDATE FAX STATUS
// ==========================
const updateFaxStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    try {
        await sql.query`
            UPDATE Faxes
            SET Status = ${status}
            WHERE Id = ${id}
        `;

        res.json({
            message: "Fax updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const engineerUpdateFax = async (req, res) => {

  const { id } = req.params;
  const { opinion, workshop } = req.body;

  try {

    await sql.query`
      UPDATE Faxes
      SET Opinion = ${opinion},
         AssignedWorkshop = ${workshop}
      WHERE Id = ${id}
    `;

    res.json({ message: "Fax updated" });

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

};

const kbeerDecision = async (req, res) => {
  const { id } = req.params;
  const { decision, werash, opinion } = req.body;
  const role = req.user.role;

  if (role !== "kbeer") {
    return res.status(403).json({ message: "Only kbeer can submit decisions" });
  }

  try {
    await sql.query`
      UPDATE Faxes
      SET 
        Status = ${decision},
        AssignedWorkshop = ${werash.join(", ")},
        Opinion = ${opinion}
      WHERE Id = ${id}
    `;

    res.json({ message: "Decision submitted successfully" });

  } catch (err) {
    console.log("KBEER DECISION ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createFax,
  getFaxes,
  updateFaxStatus,
  engineerUpdateFax,
  kbeerDecision
};