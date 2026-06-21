import { useEffect, useState } from "react";
import axios from "axios";
import "./faxes.css";

function Faxes({ user, navigate }) {
  const [faxes, setFaxes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [decisions, setDecisions] = useState({});

  const role = user?.role?.toLowerCase().trim();
  const isKbeer = role?.includes("kbeer");

  const werash = ["Warsha 1", "Warsha 2", "Warsha 3", "Warsha 4", "Warsha 5"];

  useEffect(() => {
    const fetchFaxes = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/faxes", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFaxes(res.data);

        const initial = {};
        res.data.forEach((fax) => {
          initial[fax.Id] = {
            decision: "",
            werash: [],
            opinion: "",
            submitted: false,
            loading: false
          };
        });
        setDecisions(initial);

      } catch (error) {
        console.log("ERROR:", error);
        setFaxes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFaxes();
  }, []);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
    window.location.reload();
  };

  const updateDecision = (faxId, field, value) => {
    setDecisions((prev) => ({
      ...prev,
      [faxId]: { ...prev[faxId], [field]: value }
    }));
  };

  const toggleWarsha = (faxId, warsha) => {
    const current = decisions[faxId]?.werash || [];
    const updated = current.includes(warsha)
      ? current.filter((w) => w !== warsha)
      : [...current, warsha];
    updateDecision(faxId, "werash", updated);
  };

  const handleSubmitDecision = async (faxId) => {
    const d = decisions[faxId];
    if (!d.decision) return alert("Please select a decision.");
    if (d.werash.length === 0) return alert("Please select at least one warsha.");

    setDecisions((prev) => ({
      ...prev,
      [faxId]: { ...prev[faxId], loading: true }
    }));

    try {
      const token = sessionStorage.getItem("token");
      await axios.post(
        `http://localhost:5000/api/faxes/${faxId}/decision`,
        {
          decision: d.decision,
          werash: d.werash,
          opinion: d.opinion
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setDecisions((prev) => ({
        ...prev,
        [faxId]: { ...prev[faxId], submitted: true, loading: false }
      }));

    } catch (err) {
      console.log(err);
      alert("Failed to submit decision.");
      setDecisions((prev) => ({
        ...prev,
        [faxId]: { ...prev[faxId], loading: false }
      }));
    }
  };

  return (
    <div className="faxes-page">
      <div className="faxes-header">
        <h1 className="faxes-header-title">Faxes</h1>
        <div className="faxes-header-actions">
          {role?.includes("maktab") && (
            <button onClick={() => navigate("/create")}>+ Create fax</button>
          )}
          <button onClick={handleLogout}>Sign out</button>
        </div>
      </div>

      <div className="faxes-content">
        {loading ? (
          <p className="faxes-empty-text">Loading faxes...</p>
        ) : faxes.length === 0 ? (
          <p className="faxes-empty-text">No faxes found.</p>
        ) : (
          <div className="faxes-list">
            {faxes.map((fax) => {
              const d = decisions[fax.Id] || {};
              return (
                <div key={fax.Id} className="fax-card">

                  <div className="fax-card-top">
                    <h3 className="fax-card-subject">{fax.Subject || "No subject"}</h3>
                    <span className="fax-status-badge">{fax.Status}</span>
                  </div>

                  <p className="fax-card-description">{fax.Description || "No description"}</p>

                  <p className="fax-card-number">Fax number: {fax.FaxNumber || "—"}</p>

                  {isKbeer && (
                    <div className="fax-decision-section">

                      {d.submitted ? (
                        <p className="fax-decision-success">Decision submitted successfully.</p>
                      ) : (
                        <>
                          <div>
                            <label className="fax-decision-label">Decision</label>
                            <select
                              className="fax-decision-select"
                              value={d.decision || ""}
                              onChange={(e) => updateDecision(fax.Id, "decision", e.target.value)}
                            >
                              <option value="">Select decision...</option>
                              <option value="Approved">Approved</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </div>

                          <div>
                            <label className="fax-decision-label">Warsha</label>
                            <div className="fax-warsha-list">
                              {werash.map((w) => (
                                <label key={w} className="fax-warsha-checkbox">
                                  <input
                                    type="checkbox"
                                    checked={d.werash?.includes(w) || false}
                                    onChange={() => toggleWarsha(fax.Id, w)}
                                  />
                                  {w}
                                </label>
                              ))}
                            </div>
                          </div>

                          <div>
                            <label className="fax-decision-label">Opinion</label>
                            <textarea
                              className="fax-decision-textarea"
                              placeholder="Write your opinion..."
                              value={d.opinion || ""}
                              onChange={(e) => updateDecision(fax.Id, "opinion", e.target.value)}
                              rows={3}
                            />
                          </div>

                          <button
                            className="fax-decision-submit"
                            onClick={() => handleSubmitDecision(fax.Id)}
                            disabled={d.loading}
                          >
                            {d.loading ? "Submitting..." : "Submit decision"}
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Faxes;