export type JobType = "Full-time" | "Part-time" | "Contract";

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: JobType;
  experience: string;
  description: string;
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Tech Corp",
    location: "Remote",
    salary: "₦400,000",
    type: "Full-time",
    experience: "2+ years",
    description:
      "Build responsive UIs using React and TypeScript. Collaborate with designers and backend engineers.",
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "Dev Solutions",
    location: "Enugu",
    salary: "₦300,000",
    type: "Full-time",
    experience: "3+ years",
    description:
      "Design and maintain scalable REST APIs using Node.js and PostgreSQL.",
  },
  {
    id: 3,
    title: "Product Designer",
    company: "Creativa Labs",
    location: "Lagos",
    salary: "₦350,000",
    type: "Full-time",
    experience: "2+ years",
    description:
      "Own end-to-end product design from wireframes to high-fidelity prototypes using Figma.",
  },
  {
    id: 4,
    title: "Data Analyst",
    company: "FinEdge",
    location: "Abuja",
    salary: "₦280,000",
    type: "Contract",
    experience: "1+ years",
    description:
      "Analyze business data and produce actionable insights using Python and Power BI.",
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "CloudBase NG",
    location: "Remote",
    salary: "₦500,000",
    type: "Full-time",
    experience: "4+ years",
    description:
      "Manage CI/CD pipelines, cloud infrastructure on AWS, and container orchestration with Kubernetes.",
  },
  {
    id: 6,
    title: "Mobile Developer",
    company: "AppForge",
    location: "Port Harcourt",
    salary: "₦420,000",
    type: "Full-time",
    experience: "3+ years",
    description:
      "Build cross-platform mobile applications using React Native for iOS and Android.",
  },
  {
    id: 7,
    title: "Machine Learning Engineer",
    company: "NeuralNest",
    location: "Remote",
    salary: "₦600,000",
    type: "Full-time",
    experience: "4+ years",
    description:
      "Train and deploy ML models for recommendation systems and NLP pipelines.",
  },
  {
    id: 8,
    title: "QA Engineer",
    company: "TestRight Ltd",
    location: "Ibadan",
    salary: "₦220,000",
    type: "Part-time",
    experience: "2+ years",
    description:
      "Write automated tests using Cypress and Playwright. Ensure product quality before releases.",
  },
  {
    id: 9,
    title: "Technical Writer",
    company: "DocuWorld",
    location: "Remote",
    salary: "₦180,000",
    type: "Contract",
    experience: "1+ years",
    description:
      "Produce clear API documentation, user guides, and onboarding materials for developer tools.",
  },
  {
    id: 10,
    title: "Cybersecurity Analyst",
    company: "SecureNG",
    location: "Lagos",
    salary: "₦480,000",
    type: "Full-time",
    experience: "3+ years",
    description:
      "Monitor systems for vulnerabilities, conduct penetration tests, and respond to security incidents.",
  },
  {
    id: 11,
    title: "Scrum Master",
    company: "AgileWorks",
    location: "Abuja",
    salary: "₦320,000",
    type: "Full-time",
    experience: "3+ years",
    description:
      "Facilitate agile ceremonies, remove blockers, and coach teams on Scrum best practices.",
  },
  {
    id: 12,
    title: "Cloud Architect",
    company: "SkyBuild Tech",
    location: "Remote",
    salary: "₦750,000",
    type: "Full-time",
    experience: "6+ years",
    description:
      "Design and implement multi-cloud architectures on AWS and GCP for enterprise clients.",
  },
];

export default jobs;