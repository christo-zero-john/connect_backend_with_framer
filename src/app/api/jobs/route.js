// /pages/api/jobs.js
const jobs = [
  {
    job_id: "j_001",
    job_title: "Senior Motion Designer",
    job_provider: "Dribbble",
    location: "San Francisco, CA",
    date: "2023-01-29",
    tags: ["Part Time", "Senior Level", "Remote"],
    price: "$250/hr",
  },
  {
    job_id: "j_002",
    job_title: "UI/UX Designer",
    job_provider: "Behance",
    location: "New York, NY",
    date: "2023-02-05",
    tags: ["Full Time", "Mid Level"],
    price: "$85/hr",
  },
  {
    job_id: "j_003",
    job_title: "Junior Motion Designer",
    job_provider: "Dribbble",
    location: "Remote",
    date: "2023-01-20",
    tags: ["Contract", "Junior"],
    price: "$45/hr",
  },
];

export default function handler(req, res) {
  // VERY IMPORTANT: replace '*' with the real Framer origin in production
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({ jobs });
  }

  res.status(405).json({ error: "Method not allowed" });
}
