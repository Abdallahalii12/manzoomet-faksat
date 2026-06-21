import { useState } from "react";
import axios from "axios";
import "./createfax.css";

function CreateFax({ navigate }) {
  const [form, setForm] = useState({
    faxNumber: "",
    subject: "",
    description: "",
    attachmentPath: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const token = sessionStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/faxes",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      setMessage(res.data.message);
      setForm({ faxNumber: "", subject: "", description: "", attachmentPath: "" });

    } catch (err) {
      console.log(err);
      setError("Failed to send fax. Only maktab el motaba3a can create faxes.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fax-page">
      <div className="fax-header">
        <h1 className="fax-header-title">Create fax</h1>
        <button className="fax-back-button" onClick={() => navigate("/faxes")}>
          ← Back to faxes
        </button>
      </div>

      <div className="fax-content">
        <div className="fax-card">
          <div className="fax-form">
            <div>
              <label className="fax-label">Fax number</label>
              <input
                className="fax-input"
                name="faxNumber"
                placeholder="e.g. +20 2 1234 5678"
                value={form.faxNumber}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="fax-label">Subject</label>
              <input
                className="fax-input"
                name="subject"
                placeholder="Fax subject"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="fax-label">Description</label>
              <textarea
                className="fax-textarea"
                name="description"
                placeholder="Fax description"
                value={form.description}
                onChange={handleChange}
                rows={4}
              />
            </div>

            <div>
              <label className="fax-label">Attachment path</label>
              <input
                className="fax-input"
                name="attachmentPath"
                placeholder="e.g. /files/doc.pdf"
                value={form.attachmentPath}
                onChange={handleChange}
              />
            </div>

            {message && <p className="fax-success">{message}</p>}
            {error && <p className="fax-error">{error}</p>}

            <button className="fax-submit-button" onClick={handleSubmit} disabled={loading}>
              {loading ? "Sending..." : "Send fax"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateFax;