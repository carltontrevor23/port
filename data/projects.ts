import type { Project } from "@/types";
export const projects: Project[] = [
  {
    slug: "agricure",
    title: "Agricure",
    summary:
      "An AI-assisted crop disease diagnosis platform that turns uploaded crop images into practical treatment guidance.",
    problem:
      "Crop symptoms can be difficult to identify quickly, limiting access to timely advice.",
    role: "Full-stack developer",
    solution:
      "Built a Django web platform with authentication, image uploads, model inference and advisory recommendations.",
    architecture:
      "A server-rendered Django application coordinates user accounts, image storage, model inference and diagnosis results.",
    technologies: [
      "Python",
      "Django",
      "Machine Learning",
      "HTML",
      "CSS",
      "SQLite",
    ],
    features: [
      "Secure user authentication",
      "Crop image uploads",
      "Real-time disease classification",
      "Treatment recommendations",
    ],
    challenges:
      "Connecting model output to a clear, useful user journey while handling uploaded images reliably.",
    lessons:
      "AI features are most valuable when their confidence and next actions are understandable to non-technical users.",
    category: ["Full Stack", "AI & Automation"],
    status: "Completed project",
    featured: true,
    image: "/projects/agricure.svg",
    imageAlt: "Agricure crop diagnosis dashboard preview",
  },
  {
    slug: "mathematics-challenge-platform",
    title: "Mathematics Challenge Platform",
    summary:
      "A multi-user web system for schools to participate in mathematics challenges and review performance.",
    problem:
      "Schools need one organised workflow for participation, challenge administration and performance assessment.",
    role: "Full-stack developer",
    solution:
      "Developed a Laravel application with role-aware workflows and analytics for performance assessment.",
    architecture:
      "A Laravel application with a relational database separates participant, school and administration workflows.",
    technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "Bootstrap"],
    features: [
      "Multiple user types",
      "Challenge participation workflows",
      "Performance analytics",
      "Administrative management",
    ],
    challenges:
      "Designing permissions and workflows that remain understandable across several user types.",
    lessons:
      "Clear domain modelling and role boundaries reduce complexity throughout a business application.",
    category: ["Full Stack", "Business Projects"],
    status: "Completed project",
    featured: true,
    image: "/projects/math-platform.svg",
    imageAlt: "Mathematics challenge platform interface preview",
  },
  {
    slug: "pipeguard",
    title: "PipeGuard",
    summary:
      "An intelligent monitoring concept for detecting and predicting pipeline leak incidents from imagery and sensor data.",
    problem:
      "Pipeline leaks require early detection across mixed, continuously changing data sources.",
    role: "AI and software developer",
    solution:
      "Combined computer vision and time-series anomaly detection to analyse surveillance imagery and sensor readings for risk assessment.",
    architecture:
      "A monitoring pipeline ingests sensor time series and images, applies anomaly and vision models, then presents alerts for review.",
    technologies: [
      "Python",
      "Machine Learning",
      "Computer Vision",
      "Time-series Analysis",
      "Data Analytics",
    ],
    features: [
      "Sensor anomaly detection",
      "Surveillance image analysis",
      "Early risk identification",
      "Monitoring workflow",
    ],
    challenges:
      "Combining unlike data sources while keeping alerts useful and reducing noisy signals.",
    lessons:
      "Intelligent monitoring systems need traceable signals and human review, not only model predictions.",
    category: ["AI & Automation", "Backend"],
    status: "Prototype",
    featured: true,
    image: "/projects/pipeguard.svg",
    imageAlt: "PipeGuard monitoring dashboard preview",
  },
  {
    slug: "identity-verification-system",
    title: "Identity Verification System",
    summary:
      "A configurable portfolio case-study placeholder for a field-level identity comparison and reporting workflow.",
    problem:
      "Replace this text with the verified context and constraints of your project.",
    role: "[YOUR ROLE]",
    solution:
      "Replace this section with your implementation and the user value it creates.",
    architecture:
      "Document the major components, data flow, security decisions and integrations here.",
    technologies: [
      "FastAPI",
      "Python",
      "PostgreSQL",
      "React",
      "REST APIs",
      "Pytest",
    ],
    features: [
      "Field-level similarity scores",
      "Overall match confidence",
      "Audit records",
      "Verification reports",
    ],
    challenges: "[CHALLENGES]",
    lessons: "[LESSONS LEARNED]",
    category: ["Full Stack", "Backend", "Business Projects"],
    status: "Content placeholder",
    featured: false,
    image: "/projects/identity.svg",
    imageAlt: "Abstract identity verification interface placeholder",
  },
];
export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
