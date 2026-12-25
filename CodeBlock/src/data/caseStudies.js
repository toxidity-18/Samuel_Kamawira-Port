export const caseStudiesData = {
  "smartsacco-ai": {
    id: "smartsacco-ai",
    title: "SmartSACCO AI Agent",
    subtitle: "Conversational AI for Financial Services",
    status: "Completed",
    overview: {
      what: "A conversational AI prototype designed for SACCO (Savings and Credit Cooperative Organization) and financial-services use cases.",
      does: "Combines language-model reasoning, retrieval-augmented generation (RAG), tool calling, REST APIs, and structured financial data to provide intelligent responses about SACCO policies, financial products, and member services.",
      why: "Financial institutions need intelligent assistants that can accurately answer member questions about policies, loan products, and account information while maintaining data security and compliance.",
      status: "Completed and deployed"
    },
    problem: {
      statement: "SACCO members often struggle to find accurate information about policies, loan requirements, and financial products. Traditional customer support is limited by availability and consistency.",
      who: "SACCO members, financial institution staff, and potential customers seeking information about financial products and services.",
      why: "Inaccurate or inconsistent information can lead to poor financial decisions, member dissatisfaction, and increased support costs. An AI agent can provide 24/7 accurate, consistent responses."
    },
    objectives: [
      "Build a conversational AI agent that can answer SACCO-related questions accurately",
      "Implement retrieval-augmented generation (RAG) to ground responses in actual policy documents",
      "Create tool-calling capabilities to fetch real-time financial data through REST APIs",
      "Design a user-friendly interface for natural language interaction",
      "Demonstrate integration of multiple AI technologies (LLM, embeddings, vector database, APIs)"
    ],
    role: {
      implemented: [
        "Designed and implemented the FastAPI backend with REST endpoints",
        "Built the LangChain-based conversational agent with tool-calling capabilities",
        "Created the RAG pipeline using ChromaDB for document retrieval",
        "Integrated Google Gemini as the language model",
        "Developed the Streamlit frontend interface",
        "Implemented SQLite database for storing conversation history and metadata",
        "Created tool functions for financial data retrieval"
      ],
      technologies: ["Python", "FastAPI", "LangChain", "Google Gemini", "RAG", "ChromaDB", "SQLite", "Streamlit"],
      aiAssisted: "Used AI tools for debugging LangChain configurations and optimizing prompt engineering"
    },
    architecture: {
      frontend: "Streamlit web application providing a chat interface for user interaction",
      backend: "FastAPI REST API handling conversational logic, tool execution, and database operations",
      database: "SQLite for conversation history and metadata; ChromaDB vector database for document embeddings",
      api: "REST endpoints for chat interactions, document queries, and financial data retrieval",
      workflow: "User input → FastAPI → LangChain Agent → Tool calling (API/Database) → Response generation → Streamlit display"
    },
    implementation: [
      "Set up FastAPI backend with endpoints for chat, document upload, and financial queries",
      "Implemented LangChain agent with custom tools for SACCO policy lookup and financial data retrieval",
      "Created RAG pipeline: document chunking → embedding generation → ChromaDB storage → retrieval on query",
      "Built Streamlit interface with chat history, source citations, and tool execution visibility",
      "Integrated Google Gemini API for natural language understanding and response generation",
      "Implemented SQLite database to track conversations and user interactions"
    ],
    challenges: [
      {
        challenge: "LangChain tool-calling configuration was complex and poorly documented",
        solution: "Experimented with different agent types and tool definitions. Used AI debugging tools to understand the correct syntax for tool registration and execution."
      },
      {
        challenge: "RAG retrieval accuracy was inconsistent with similar queries",
        solution: "Improved document chunking strategy and added metadata filtering. Tuned embedding parameters and implemented better prompt engineering for retrieval context."
      },
      {
        challenge: "API response times were slow for complex queries",
        solution: "Implemented caching for frequently accessed financial data and optimized database queries. Added loading indicators in the UI to improve perceived performance."
      }
    ],
    testing: [
      "Manual functional testing of conversational flows with various question types",
      "Input validation testing to ensure the agent handles edge cases gracefully",
      "API endpoint testing using browser developer tools and curl commands",
      "RAG retrieval accuracy testing with known policy questions",
      "Tool-calling verification to ensure financial data is fetched correctly",
      "Cross-browser testing (Chrome, Firefox) for Streamlit interface"
    ],
    results: {
      implemented: [
        "Working conversational AI agent that can answer SACCO policy questions",
        "RAG system that retrieves and cites relevant policy documents",
        "Tool-calling integration that fetches real-time financial data",
        "User-friendly Streamlit interface with chat history",
        "Deployed application accessible via web browser"
      ],
      limitations: [
        "Limited to SACCO-specific use cases; not a general-purpose financial advisor",
        "Response quality depends on the quality of uploaded policy documents",
        "No persistent user authentication or personalized recommendations yet",
        "Streamlit interface is functional but not production-grade for high-traffic use"
      ]
    },
    lessons: [
      "LangChain's tool-calling system is powerful but requires careful configuration and testing",
      "RAG systems need iterative tuning—chunk size, embedding model, and retrieval parameters all matter",
      "AI applications require robust error handling and graceful degradation when tools fail",
      "Streamlit is excellent for prototyping but has limitations for production applications",
      "Integrating multiple AI technologies (LLM + RAG + Tools) creates exponential complexity"
    ],
    resources: {
      github: "https://github.com/toxidity-18/SMARTSACCO-AI-Agent-",
      liveDemo: "https://smartsacco-frontend-ai-agent.streamlit.app/",
      screenshots: [] // Will be added later
    }
  },

  "credit-risk-analysis": {
    id: "credit-risk-analysis",
    title: "Seasonal Credit Risk Analysis Dashboard",
    subtitle: "Data-Driven Credit Risk Case Study",
    status: "Completed",
    overview: {
      what: "A credit-risk analysis case study exploring how loan disbursement timing and agricultural harvest cycles may influence repayment outcomes.",
      does: "Cleans, validates, and analyzes loan data to identify patterns in default rates based on seasonal factors. Provides an interactive dashboard for exploring the data and visualizations.",
      why: "Understanding seasonal patterns in credit risk can help financial institutions optimize loan disbursement timing, improve repayment rates, and better serve agricultural communities.",
      status: "Completed and deployed"
    },
    problem: {
      statement: "Financial institutions lack data-driven insights into how seasonal factors (like harvest cycles) affect loan repayment outcomes, leading to suboptimal lending decisions.",
      who: "Credit risk analysts, loan officers, and financial institution managers who need to understand seasonal patterns in loan performance.",
      why: "Without understanding seasonal risk factors, institutions may disburse loans at times when borrowers are less likely to repay, leading to higher default rates and financial losses."
    },
    objectives: [
      "Clean and validate raw loan data to ensure analysis accuracy",
      "Engineer features that capture seasonal and harvest-related patterns",
      "Perform SQL-based analysis to calculate default rates by season and loan characteristics",
      "Create visualizations that clearly communicate seasonal risk patterns",
      "Build an interactive dashboard for exploring the data and findings"
    ],
    role: {
      implemented: [
        "Data cleaning pipeline using Pandas to handle missing values and outliers",
        "Feature engineering to create 'Harvest Gap' metric (time between loan disbursement and nearest harvest)",
        "SQL queries for calculating default rates by various dimensions (season, loan amount, borrower type)",
        "Data visualizations using Matplotlib to show seasonal patterns",
        "Streamlit dashboard with interactive filters and charts",
        "Technical documentation of methodology and findings"
      ],
      technologies: ["Python", "Pandas", "SQL", "SQLite", "Streamlit", "Matplotlib"],
      aiAssisted: "Used AI tools to help design SQL queries and optimize data visualization choices"
    },
    architecture: {
      frontend: "Streamlit dashboard with interactive filters, charts, and data tables",
      backend: "Python scripts for data processing and analysis",
      database: "SQLite database storing cleaned loan data and analysis results",
      api: "No REST API; direct database queries from Streamlit",
      workflow: "Raw data → Pandas cleaning → Feature engineering → SQLite storage → SQL analysis → Matplotlib visualizations → Streamlit display"
    },
    implementation: [
      "Loaded raw loan data and performed initial exploration to understand data quality issues",
      "Implemented data cleaning: handled missing values, removed duplicates, standardized date formats",
      "Engineered 'Harvest Gap' feature: calculated days between loan disbursement and nearest harvest date",
      "Created SQLite database with normalized tables for loans, borrowers, and repayment records",
      "Wrote SQL queries to calculate default rates by season, loan amount brackets, and borrower types",
      "Built Matplotlib visualizations: seasonal default rate trends, harvest gap vs. default correlation",
      "Developed Streamlit dashboard with sidebar filters for season, loan amount, and borrower type"
    ],
    challenges: [
      {
        challenge: "Raw data had inconsistent date formats and missing harvest dates",
        solution: "Created a robust date parsing function that handles multiple formats. For missing harvest dates, used regional average harvest dates based on crop type."
      },
      {
        challenge: "Defining 'default' was ambiguous in the raw data",
        solution: "Consulted financial literature and defined default as '90+ days overdue'. Created a binary default flag based on this threshold."
      },
      {
        challenge: "Visualizations were cluttered and hard to interpret",
        solution: "Iterated on chart designs, added clear labels, used color coding for seasons, and implemented interactive tooltips in Streamlit."
      }
    ],
    testing: [
      "Data validation checks to ensure cleaning didn't introduce errors",
      "SQL query verification by manually calculating a sample of default rates",
      "Feature engineering validation: checked Harvest Gap calculations against manual examples",
      "Dashboard functionality testing: verified filters work correctly and update visualizations",
      "Cross-browser testing of Streamlit interface"
    ],
    results: {
      implemented: [
        "Cleaned and validated loan dataset ready for analysis",
        "Harvest Gap feature capturing seasonal timing effects",
        "SQL-based analysis showing default rates by season and loan characteristics",
        "Interactive dashboard with filters and visualizations",
        "Clear visualizations demonstrating seasonal risk patterns"
      ],
      limitations: [
        "Analysis is based on a specific dataset; results may not generalize to other regions or loan types",
        "Harvest Gap feature assumes fixed harvest dates; actual harvest timing can vary",
        "Dashboard is for exploratory analysis, not real-time decision support",
        "No predictive modeling yet; this is descriptive analysis only"
      ]
    },
    lessons: [
      "Data cleaning is 80% of the work—robust validation is critical for accurate analysis",
      "Feature engineering requires domain knowledge; understanding harvest cycles was key",
      "SQL is powerful for analytical queries but requires careful optimization for large datasets",
      "Visualizations should tell a story—iterative design improves clarity",
      "Streamlit is excellent for rapid dashboard prototyping with Python data science workflows"
    ],
    resources: {
      github: "https://github.com/toxidity-18/Fortune-Credit-Data-Analysis-",
      liveDemo: "https://fortunecreditriskanalysis.streamlit.app/",
      screenshots: [] // Will be added later
    }
  },

  "internship-logbook": {
    id: "internship-logbook",
    title: "Student Internship LogBook System",
    subtitle: "Database-Driven Internship Management",
    status: "Completed",
    overview: {
      what: "A database-driven internship logbook application for managing students, supervisors, assignments, and daily internship records.",
      does: "Provides a web interface for students to log daily activities, supervisors to review and approve logs, and administrators to manage users and assignments.",
      why: "Educational institutions need a systematic way to track student internship progress, ensure accountability, and maintain records for assessment purposes.",
      status: "Completed"
    },
    problem: {
      statement: "Manual internship tracking using paper logbooks or spreadsheets is inefficient, prone to errors, and difficult to manage at scale.",
      who: "Students on internship, internship supervisors, and educational institution administrators.",
      why: "Without a digital system, tracking daily activities, verifying attendance, and assessing student progress is time-consuming and lacks transparency."
    },
    objectives: [
      "Create a user-friendly web interface for logging daily internship activities",
      "Implement role-based access control for students, supervisors, and administrators",
      "Build a relational database to store users, assignments, and log entries",
      "Provide CRUD functionality for managing internship records",
      "Enable supervisors to review and approve student logs"
    ],
    role: {
      implemented: [
        "Designed MySQL database schema with tables for users, students, supervisors, assignments, and logs",
        "Developed PHP backend with user authentication and session management",
        "Created role-based access control system",
        "Built CRUD interfaces for managing students, supervisors, and log entries",
        "Implemented Bootstrap-based responsive frontend",
        "Wrote technical documentation including ERD and user manual"
      ],
      technologies: ["PHP", "MySQL", "Bootstrap"],
      aiAssisted: "Used AI tools to help design the database schema and debug PHP authentication logic"
    },
    architecture: {
      frontend: "Bootstrap-based responsive web interface with forms and data tables",
      backend: "PHP scripts handling authentication, authorization, and database operations",
      database: "MySQL relational database with normalized tables",
      api: "No REST API; direct database queries from PHP",
      workflow: "User login → Role detection → Dashboard display → Form submission → Database write → Confirmation"
    },
    implementation: [
      "Designed ERD and created MySQL database with proper relationships and constraints",
      "Implemented PHP user authentication with password hashing and session management",
      "Built role-based access control: students see their logs, supervisors see assigned students, admins see all",
      "Created CRUD interfaces: add/edit/delete students, supervisors, assignments, and log entries",
      "Developed Bootstrap frontend with responsive forms and data tables",
      "Implemented validation on both client-side (JavaScript) and server-side (PHP)"
    ],
    challenges: [
      {
        challenge: "Designing the database schema to handle complex relationships between students, supervisors, and multiple assignments",
        solution: "Created a normalized schema with junction tables for many-to-many relationships. Used foreign keys to maintain referential integrity."
      },
      {
        challenge: "Implementing secure authentication and preventing unauthorized access",
        solution: "Used PHP password_hash() for secure password storage. Implemented session-based authentication with role checks on every protected page."
      },
      {
        challenge: "Bootstrap styling conflicts with custom form layouts",
        solution: "Used Bootstrap's grid system and utility classes consistently. Created custom CSS only where Bootstrap's defaults didn't meet requirements."
      }
    ],
    testing: [
      "Manual testing of all CRUD operations for each entity",
      "Authentication testing: verified login, logout, and session timeout",
      "Role-based access testing: confirmed students can't access supervisor pages",
      "Input validation testing: checked form submissions with invalid data",
      "Database integrity testing: verified foreign key constraints work correctly"
    ],
    results: {
      implemented: [
        "Working web application for managing internship logbooks",
        "Role-based access control for students, supervisors, and administrators",
        "CRUD functionality for all entities",
        "Responsive Bootstrap interface",
        "Technical documentation including ERD and user manual"
      ],
      limitations: [
        "No file upload functionality for attaching documents to logs",
        "Limited reporting and analytics capabilities",
        "No email notifications for log approvals or reminders",
        "Bootstrap interface is functional but not highly customized"
      ]
    },
    lessons: [
      "Database design is foundational—poor schema design causes cascading problems",
      "Authentication and authorization require careful attention to security best practices",
      "PHP's built-in functions (password_hash, sessions) are reliable when used correctly",
      "Bootstrap accelerates frontend development but requires understanding its grid system",
      "Technical documentation is as important as the code itself for maintainability"
    ],
    resources: {
      github: "https://github.com/toxidity-18/LogBook",
      liveDemo: null,
      screenshots: [] // Will be added later
    }
  },

  "codekids": {
    id: "codekids",
    title: "CodeKids — Mini Learning Management System",
    subtitle: "Educational Technology for Young Learners",
    status: "In Development",
    overview: {
      what: "An independent educational technology prototype designed to demonstrate how children can access structured coding lessons, interact with educational content, and monitor their learning progress.",
      does: "Provides a student-facing interface for browsing and completing coding lessons, and an administrator interface for managing lessons and tracking student progress.",
      why: "Children need engaging, age-appropriate platforms to learn coding concepts. This project demonstrates full-stack development skills while addressing a real educational need.",
      status: "In active development"
    },
    problem: {
      statement: "Many existing learning platforms are either too complex for young learners or lack proper progress tracking and lesson management capabilities.",
      who: "Children aged 8-14 learning to code, their parents monitoring progress, and educators creating and managing lesson content.",
      why: "Without a dedicated platform, children struggle to find age-appropriate coding resources, and educators lack tools to track individual student progress effectively."
    },
    objectives: [
      "Create an engaging, child-friendly interface for browsing and completing coding lessons",
      "Implement student registration and authentication",
      "Build a lesson management system with categorization by difficulty",
      "Enable lesson completion tracking and progress monitoring",
      "Create an administrator dashboard for managing lessons and viewing student progress",
      "Demonstrate full-stack development with React frontend and FastAPI backend"
    ],
    role: {
      implemented: [
        "Project initialization and architecture design",
        "React frontend setup with Vite and Tailwind CSS",
        "Planning database schema and API endpoints",
        "Designing user flows for students and administrators"
      ],
      technologies: ["React", "Vite", "JavaScript", "Tailwind CSS", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Git", "GitHub"],
      aiAssisted: "Using AI tools for architecture planning and code generation assistance",
      ongoing: [
        "Building student dashboard and lesson interfaces",
        "Developing FastAPI backend with SQLAlchemy ORM",
        "Implementing PostgreSQL database integration",
        "Creating authentication system",
        "Building administrator dashboard"
      ]
    },
    architecture: {
      frontend: "React application with Vite build tool and Tailwind CSS for styling",
      backend: "FastAPI REST API with SQLAlchemy ORM for database operations",
      database: "PostgreSQL relational database for users, lessons, and progress tracking",
      api: "RESTful endpoints for authentication, lesson management, and progress tracking",
      workflow: "Student/Admin login → Dashboard → Browse/Manage lessons → Complete/Track progress → Database updates"
    },
    implementation: [
      "Initialized React project with Vite and configured Tailwind CSS",
      "Designed component architecture for student and admin interfaces",
      "Planned PostgreSQL database schema with tables for users, lessons, categories, and progress",
      "Set up FastAPI project structure with SQLAlchemy models",
      "Designed REST API endpoints following RESTful conventions",
      "Created Git repository and established development workflow"
    ],
    challenges: [
      {
        challenge: "Designing a child-friendly interface that is both engaging and functional",
        solution: "Researching educational UI patterns and planning to use bright colors, clear typography, and intuitive navigation. Will iterate based on feedback."
      },
      {
        challenge: "Structuring the database to handle lesson hierarchies and progress tracking",
        solution: "Designed a schema with lessons, categories, and a progress table linking students to completed lessons. Using SQLAlchemy relationships to manage complexity."
      },
      {
        challenge: "Implementing secure authentication for both students and administrators",
        solution: "Planning to use JWT tokens with FastAPI's security utilities. Will implement role-based access control to separate student and admin functionality."
      }
    ],
    testing: [
      "Planning unit tests for backend API endpoints using Pytest",
      "Planning component tests for React frontend using React Testing Library",
      "Will implement manual testing of user flows for both students and administrators",
      "Will test database operations and API responses for correctness"
    ],
    results: {
      implemented: [
        "Project structure and architecture design",
        "React frontend initialization with Tailwind CSS",
        "FastAPI backend project setup",
        "Database schema design",
        "API endpoint planning"
      ],
      planned: [
        "Student registration and authentication",
        "Student dashboard with lesson browsing",
        "Lesson completion tracking",
        "Administrator dashboard for lesson management",
        "Progress monitoring and reporting"
      ],
      limitations: [
        "Currently in early development stages",
        "No live demo available yet",
        "Features are being implemented incrementally"
      ]
    },
    lessons: [
      "Full-stack projects require careful upfront architecture planning",
      "Choosing the right technology stack is critical for project success",
      "Breaking a large project into manageable phases prevents overwhelm",
      "Documentation and planning save time in the long run",
      "Iterative development allows for course correction based on learning"
    ],
    resources: {
      github: null, // Will be added when project is public
      liveDemo: null,
      screenshots: [],
      developmentJournal: true // Indicates this project has an ongoing development journal
    }
  }
};