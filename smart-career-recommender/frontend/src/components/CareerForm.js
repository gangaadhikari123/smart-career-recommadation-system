import { useState } from "react";

function CareerForm() {
  const [skills, setSkills] = useState("");
  const [results, setResults] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const skillsArray = skills.split(",").map(s => s.trim());

    const res = await fetch("http://localhost:5000/api/career/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills: skillsArray })
    });

    const data = await res.json();
    if (data.message) {
      setResults([]);
      alert(data.message);
    } else {
      setResults(data);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center" }}>Career Recommendation</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", marginBottom: "20px" }}>
        <input 
          type="text" 
          placeholder="Enter skills (comma separated)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          style={{ flex: 1, padding: "10px", fontSize: "16px" }}
        />
        <button type="submit" style={{ padding: "10px 20px", fontSize: "16px", marginLeft: "10px", cursor: "pointer" }}>Get Careers</button>
      </form>

      <div>
        {results.map((career, index) => (
          <div key={index} style={{ 
            border: "1px solid #ccc", 
            borderRadius: "8px", 
            padding: "15px", 
            marginBottom: "10px",
            backgroundColor: "#f9f9f9"
          }}>
            <h3>{career.field}</h3>
            <p>{career.description}</p>
            <p><strong>Match:</strong> {career.matchPercentage}%</p>
            <p><strong>Required Skills:</strong> {career.requiredSkills.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CareerForm;
