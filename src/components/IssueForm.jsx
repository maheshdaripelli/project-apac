import { useState } from "react";
import { generateCommunitySolution } from "../services/geminiService";
import ResultCard from "./ResultCard";
import Loading from "./Loading";

const categories = [
  "Garbage",
  "Road Damage",
  "Water Leakage",
  "Street Light",
  "Traffic",
  "Safety",
  "Electricity",
  "Other",
];

const IssueForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    category: "Garbage",
    location: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.location || !formData.description) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);
      setResult("");

      const response = await generateCommunitySolution(formData);

      setResult(response);
    } catch (err) {
      console.error(err);

      setResult("Unable to generate AI response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 5px 20px rgba(0,0,0,.08)",
      }}
    >
      <h2
        style={{
          marginBottom: "25px",
          color: "#1e3a8a",
        }}
      >
        Report Community Issue
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 20 }}>
          <label>Issue Title</label>

          <input
            type="text"
            name="title"
            placeholder="Road filled with potholes"
            value={formData.title}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label>Category</label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={inputStyle}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label>Location</label>

          <input
            type="text"
            name="location"
            placeholder="Hyderabad"
            value={formData.location}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: 20 }}>
          <label>Description</label>

          <textarea
            rows="6"
            name="description"
            placeholder="Describe the issue..."
            value={formData.description}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <button style={buttonStyle} type="submit">
          Analyze using AI
        </button>
      </form>

      {loading && <Loading />}

      {result && <ResultCard result={result} />}
    </div>
  );
};

const inputStyle = {
  width: "100%",
  marginTop: "8px",
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px",
};

const buttonStyle = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "14px 24px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "600",
};

export default IssueForm;
