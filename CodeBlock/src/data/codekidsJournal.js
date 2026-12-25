export const codekidsJournalData = [
  {
    id: "entry-001",
    date: "2026-12-20",
    title: "Project Initialization and Architecture Planning",
    phase: "Phase 1: Project Setup",
    summary: "Set up the project structure, configured development tools, and planned the overall architecture.",
    details: [
      "Initialized React project with Vite for fast development",
      "Configured Tailwind CSS v4 for styling",
      "Set up Git repository and established branching strategy",
      "Created folder structure following best practices",
      "Planned component architecture for student and admin interfaces"
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Git"],
    challenges: "Deciding on the project structure and component organization for a full-stack application.",
    solution: "Researched common React project structures and adapted one that separates concerns clearly.",
    learnings: "A good project structure saves time later. Investing in setup pays off during development.",
    screenshots: []
  },
  {
    id: "entry-002",
    date: "2026-12-22",
    title: "Database Schema Design",
    phase: "Phase 1: Project Setup",
    summary: "Designed the PostgreSQL database schema to support users, lessons, and progress tracking.",
    details: [
      "Created ERD (Entity Relationship Diagram) for the database",
      "Designed tables: users, lessons, categories, progress, roles",
      "Established relationships between entities (one-to-many, many-to-many)",
      "Planned indexes for performance optimization",
      "Documented schema decisions and constraints"
    ],
    technologies: ["PostgreSQL", "SQLAlchemy", "ERD Design"],
    challenges: "Modeling the relationship between students and lessons with progress tracking.",
    solution: "Created a junction table (progress) that links students to completed lessons with timestamps.",
    learnings: "Database design is foundational. Poor design here causes problems throughout the application.",
    screenshots: []
  },
  {
    id: "entry-003",
    date: "2026-12-24",
    title: "FastAPI Backend Initialization",
    phase: "Phase 3: Backend Development",
    summary: "Set up the FastAPI backend with basic project structure and database connection.",
    details: [
      "Initialized FastAPI project with proper folder structure",
      "Configured SQLAlchemy ORM for database operations",
      "Set up database connection to PostgreSQL",
      "Created basic models for User, Lesson, and Category",
      "Implemented database migration setup with Alembic"
    ],
    technologies: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic"],
    challenges: "Configuring SQLAlchemy models to work correctly with PostgreSQL.",
    solution: "Studied SQLAlchemy documentation and tested database connections with simple queries.",
    learnings: "ORMs abstract database operations but understanding the underlying SQL is still important.",
    screenshots: []
  },
  {
    id: "entry-004",
    date: "2026-12-26",
    title: "Student Dashboard UI Design",
    phase: "Phase 2: Frontend Development",
    summary: "Designed and implemented the student dashboard interface with lesson browsing.",
    details: [
      "Created responsive dashboard layout with Tailwind CSS",
      "Built lesson card components with difficulty indicators",
      "Implemented lesson filtering by category and difficulty",
      "Added search functionality for lessons",
      "Designed progress tracking display"
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    challenges: "Creating an engaging, child-friendly interface that is also functional.",
    solution: "Used bright colors, clear typography, and intuitive navigation patterns from educational platforms.",
    learnings: "UI design for children requires simplicity and clear visual hierarchy.",
    screenshots: []
  }
];