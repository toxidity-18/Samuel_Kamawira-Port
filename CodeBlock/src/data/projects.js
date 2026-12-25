export const projectsData = [
  {
    id: "smartsacco-ai",
    title: "SmartSACCO AI Agent",
    status: "Completed",
    description: "A conversational AI prototype for SACCO and financial-services use cases that combines language-model reasoning, retrieval-augmented generation, tool calling, REST APIs and structured financial data.",
    technologies: ["Python", "FastAPI", "LangChain", "Google Gemini", "RAG", "ChromaDB", "SQLite", "Streamlit"],
    features: [
      "AI-powered conversational agent",
      "Policy document retrieval",
      "Financial information retrieval through REST APIs",
      "Tool-based workflows",
      "SQLite database integration",
      "Deployed frontend and backend"
    ],
    github: "https://github.com/toxidity-18/SMARTSACCO-AI-Agent-",
    liveDemo: "https://smartsacco-frontend-ai-agent.streamlit.app/",
    caseStudyRoute: "/projects/smartsacco-ai",
    image: "/images/smartsacco-placeholder.jpg" // We'll create a placeholder visual
  },
  {
    id: "credit-risk-analysis",
    title: "Seasonal Credit Risk Analysis Dashboard",
    status: "Completed",
    description: "A credit-risk analysis case study exploring how loan disbursement timing and agricultural harvest cycles may influence repayment outcomes.",
    technologies: ["Python", "Pandas", "SQL", "SQLite", "Streamlit", "Matplotlib"],
    features: [
      "Data cleaning",
      "Data validation",
      "Harvest Gap feature engineering",
      "SQL-based analysis",
      "Default-rate calculations",
      "Interactive dashboard",
      "Data visualizations"
    ],
    github: "https://github.com/toxidity-18/Fortune-Credit-Data-Analysis-",
    liveDemo: "https://fortunecreditriskanalysis.streamlit.app/",
    caseStudyRoute: "/projects/credit-risk-analysis",
    image: "/images/credit-risk-placeholder.jpg"
  },
  {
    id: "internship-logbook",
    title: "Student Internship LogBook System",
    status: "Completed",
    description: "A database-driven internship logbook application for managing students, supervisors, assignments and daily internship records.",
    technologies: ["PHP", "MySQL", "Bootstrap"],
    features: [
      "User authentication",
      "Role-based access control",
      "CRUD functionality",
      "Database management",
      "Technical documentation"
    ],
    github: "https://github.com/toxidity-18/LogBook",
    liveDemo: null, // No live demo available
    caseStudyRoute: "/projects/internship-logbook",
    image: "/images/logbook-placeholder.jpg"
  },
  {
    id: "codekids",
    title: "CodeKids — Mini Learning Management System",
    status: "In Development",
    description: "An independent educational technology prototype designed to demonstrate how children can access structured coding lessons, interact with educational content and monitor their learning progress.",
    technologies: ["React", "Vite", "JavaScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL (Learning)", "SQLAlchemy", "Git", "GitHub"],
    features: [
      "Student registration and authentication",
      "Student dashboard",
      "Coding lessons",
      "Lesson categorization by difficulty",
      "Lesson details and learning resources",
      "Lesson completion tracking",
      "Student progress monitoring",
      "Administrator dashboard",
      "Lesson creation and management",
      "Database-backed user and lesson records"
    ],
    github: null, // Will be added when project is public
    liveDemo: null,
    caseStudyRoute: "/projects/codekids",
    image: "/images/codekids-placeholder.jpg"
  }
];