import { careers } from "../data/careerData.js";

export const getRecommendation = (req, res) => {
  const { skills } = req.body;

  if (!skills || skills.length === 0) {
    return res.status(400).json({ message: "Please provide at least one skill." });
  }

  const userSkills = skills.map(s => s.toLowerCase());

  const results = careers.map(career => {
    const careerSkills = career.requiredSkills.map(s => s.toLowerCase());
    const matchedSkills = careerSkills.filter(skill => userSkills.includes(skill));
    const matchPercentage = (matchedSkills.length / careerSkills.length) * 100;

    return { ...career, matchPercentage: Math.round(matchPercentage) };
  });

  const sortedResults = results
    .filter(c => c.matchPercentage > 0)
    .sort((a, b) => b.matchPercentage - a.matchPercentage);

  if (sortedResults.length === 0) {
    return res.json({ message: "No matching careers found." });
  }

  res.json(sortedResults);
};
