import React, { useState } from "react";

function Recommend() {
  const [skill, setSkill] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Since we are not using DB, we will use dummy data
    const careers = [
      { field: "Software Engineering", skills: ["coding", "logic"] },
      { field: "Data Science", skills: ["python", "math"] },
      { field: "Digital Marketing", skills: ["communication", "creativity"] },
    ];

    const match = careers.filter((c) =>
      c.skills.includes(skill.toLowerCase())
    );

    if (match.length === 0) {
      setResult("No matching career found.");
    } else {
      setResult(match.map((c) => c.field).join(", "));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Career Recommender</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter a skill (e.g., coding)"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />
        <button type="submit">Get Recommendation</button>
      </form>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Recommended Career: {result}</h3>
        </div>
      )}
    </div>
  );
}

export default Recommend;
