// src/data/portfolioData.js
// Central data store for all portfolio content

export const personalInfo = {
  name: "Mohan Munusamy",
  role: "Full Stack Web Developer",
  location: "Tiruvannamalai, Tamil Nadu",
  email: "mohan@example.com",
  github: "https://github.com/mohanmunusamy",
  linkedin: "https://linkedin.com/in/mohanmunusamy",
  summary:
    "Motivated and detail-oriented Full Stack Web Developer with hands-on experience building web applications using React.js and Python (Flask). Skilled in REST API development, frontend UI design, database integration, and responsive web applications.",
};

export const education = {
  degree: "B.Tech Information Technology",
  period: "2022 – 2026",
  college: "Sri Balaji Chockalingam Engineering College",
  location: "Tamil Nadu, India",
};

export const skills = [
  {
    category: "Frontend",
    icon: "🎨",
    items: ["React.js", "HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    items: ["Python", "Flask", "REST API Development"],
  },
  {
    category: "Database",
    icon: "🗄️",
    items: ["MySQL", "MongoDB", "SQL"],
  },
  {
    category: "Tools",
    icon: "🛠️",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    category: "Concepts",
    icon: "💡",
    items: [
      "CRUD Operations",
      "RESTful APIs",
      "Responsive Web Design",
      "Component-based Architecture",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Autonomous Log Investigation System",
    description:
      "Full stack web application for automated system log analysis and anomaly detection. Features REST API integration with MySQL database. Presented at a National Level Conference.",
    techStack: ["Python", "Flask", "React", "MySQL", "REST API"],
    highlight: "🏆 National Level Conference",
    github: "https://github.com/mohanmunusamy",
    live: null,
  },
  {
    id: 2,
    title: "User Authentication System",
    description:
      "Secure JWT-based authentication system with login/signup flows, protected routes, and password hashing. Built for production-level security standards.",
    techStack: ["Python", "Flask", "React", "MongoDB", "JWT"],
    highlight: null,
    github: "https://github.com/mohanmunusamy",
    live: null,
  },
  {
    id: 3,
    title: "AI-Powered Climate Change Dashboard",
    description:
      "Interactive climate visualization dashboard featuring dynamic charts, real-time data rendering, full CRUD operations, and a fully responsive UI.",
    techStack: ["Python", "Flask", "React", "REST API", "Chart.js"],
    highlight: "🤖 AI-Powered",
    github: "https://github.com/mohanmunusamy",
    live: null,
  },
];

export const internship = {
  role: "Full Stack Web Development Intern",
  company: "Besant Technologies",
  period: "2024",
  points: [
    "Worked on frontend, backend, and database integration in real-world projects.",
    "Built multiple CRUD applications with clean architecture.",
    "Collaborated with REST APIs and integrated external services.",
  ],
};
