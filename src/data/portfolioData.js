export const portfolioData = {
  hero: {
    name: "Vivek Kumar Yadav",
    role: "Software Developer | Java Backend & AI/ML",
    description: "I build Java APIs, full-stack React applications, and Python ML/NLP tools with a focus on testing, evaluation and deployment.",
    resumePath: "/resume/Vivek-Kumar-Yadav-Resume.pdf",
    mlResumePath: "/resume/Vivek-Kumar-Yadav-AI-ML-Resume.pdf",
    githubUrl: "https://github.com/vivekYadav129",
    linkedinUrl: "https://linkedin.com/in/vivekyadav129/",
  },
  about: {
    title: "About Me",
    description: "I am a final-year B.Tech Information Technology student focused on becoming a professional software developer. My primary technical direction is Java backend development with Spring Boot, while I also have strong frontend development experience with React.js. \n\nI enjoy solving programming problems, learning backend architecture, and turning ideas into working products. I am passionate about building real-world applications and constantly improving my technical skills.",
  },
  skills: {
    frontend: ["HTML5", "CSS3", "JavaScript", "React.js", "Vite", "Tailwind CSS", "Bootstrap"],
    backend: ["Java", "Spring Boot", "REST APIs", "JWT", "Authentication & Authorization"],
    database: ["PostgreSQL", "pgvector", "MySQL", "MongoDB"],
    tools: ["Git", "GitHub", "Postman", "Maven", "IntelliJ IDEA", "VS Code"],
    core: ["Data Structures & Algorithms", "Object-Oriented Programming", "SQL", "API Development"]
  },
  projects: [
    {
      id: 4,
      title: "Cognivault AI",
      categories: ["Backend & Web", "Generative AI"],
      metrics: [{ value: "64", label: "local tests passed" }, { value: "100", label: "benchmark questions" }],
      preview: "/demo0.jpg",
      description: "Ask questions about a document and check each answer against the source. I built the Spring Boot API to split files into passages, retrieve relevant text with pgvector and return answers with citations.",
      techStack: ["Java", "Spring Boot", "PostgreSQL", "pgvector", "React", "RAG", "Gemini", "OpenAI"],
      features: ["PDF, DOCX and TXT uploads", "Quiz generation", "Semantic search with document embeddings and cosine similarity", "64 automated tests passed in the development environment", "100 benchmark questions, including 20 with no answer in the documents"],
      githubUrl: "https://github.com/vivekYadav129/Cognivault-AI",
      liveUrl: "https://frontend-five-dun-34.vercel.app/"
    },
    {
      id: 1,
      title: "Matty Design Studio",
      categories: ["Backend & Web"],
      preview: "/demo1.jpg",
      description: "A browser-based editor for creating and saving designs. I connected a React canvas to Spring Boot APIs for user accounts, image uploads and design storage.",
      techStack: ["React", "Spring Boot", "MongoDB", "JWT", "Cloudinary"],
      features: ["Canvas editing", "Cloudinary image uploads", "Save and reopen designs", "Role-based access"],
      githubUrl: "https://github.com/vivekYadav129/Matty",
      liveUrl: "https://matty-design-tau.vercel.app/",
      image: "/projects/matty.jpg"
    },
    {
      id: 5,
      title: "PredictIQ AI",
      categories: ["AI / ML"],
      visual: "rul",
      description: "An educational remaining useful life (RUL) prediction system for NASA simulated turbofan engines. An attributed open-source extension with independently trained models, group-aware validation and an interactive inference demo.",
      techStack: ["Python", "XGBoost", "scikit-learn", "Optuna", "MLflow", "FastAPI", "Streamlit"],
      metrics: [{ value: "3.6%", label: "lower last-cycle RMSE" }, { value: "10.5%", label: "lower last-cycle MAE" }],
      features: ["FD001 training: 20,131 usable records, 100 engines and 235 engineered features", "Compared Ridge (17.13 RMSE) with XGBoost (16.51 RMSE) on 100 held-out engines; XGBoost MAE was 12.22 versus 13.65 for Ridge", "Five Optuna trials, three engine-grouped cross-validation folds and MLflow experiment tracking", "Input-validated FastAPI service available locally; hosted Streamlit demo runs inference in-process", "FD001 educational benchmark only, not a validated aircraft maintenance system"],
      attribution: { label: "Based on cmapss-rul-mlops by Ajaz Hussain Siddiqui (MIT)", url: "https://github.com/ajazhussainsiddiqui/cmapss-rul-mlops" },
      githubUrl: "https://github.com/vivekYadav129/PredictIQ-AI",
      liveUrl: "https://predictiq-vivek.streamlit.app"
    },
    {
      id: 6,
      title: "HireMatch AI",
      categories: ["AI / ML"],
      preview: "/hirematch-analysis.png",
      description: "An explainable NLP assistant that compares a résumé with a job description using lexical similarity and a curated technical skill vocabulary. It highlights relevant and missing skill mentions rather than predicting hiring outcomes.",
      techStack: ["Python", "scikit-learn", "TF-IDF", "FastAPI", "React", "PyMuPDF", "Docker"],
      metrics: [{ value: "16/16", label: "backend tests passed" }, { value: "6/6", label: "synthetic ranking pairs" }],
      features: ["PDF/TXT extraction and skill mention coverage", "75% word and 25% character TF-IDF cosine similarity", "Word unigrams/bigrams and 3–5 character n-grams", "FastAPI validation, React dashboard and Docker deployment", "Six authored relevant/unrelated pairs are a sanity check, not real-world accuracy"],
      githubUrl: "https://github.com/vivekYadav129/HireMatch-AI",
      liveUrl: "https://hirematch-ai-f631.onrender.com"
    },
    {
      id: 7,
      title: "QuantEdge ML",
      categories: ["AI / ML"],
      description: "An academic market-data project comparing logistic regression and random forest on historical stock data, with chronological validation and backtesting against a buy-and-hold baseline.",
      techStack: ["Python", "Pandas", "NumPy", "scikit-learn", "Plotly", "Streamlit"],
      features: ["RSI, moving averages and historical feature engineering", "Chronological model evaluation", "Backtesting, Sharpe ratio and maximum drawdown"],
      githubUrl: "https://github.com/vivekYadav129/-Quant-ML"
    },
    {
      id: 2,
      title: "Tax Loss Harvesting",
      categories: ["Backend & Web"],
      description: "A modern web application built from a Figma-based design, featuring a clean financial dashboard and interactive user interface.",
      techStack: ["React", "Vite", "JavaScript", "REST/mock APIs", "Responsive UI"],
      features: ["Financial dashboard", "Interactive UI", "Data visualization", "Responsive design"],
      githubUrl: "https://github.com/vivekYadav129/tax-loss-harvesting",
      liveUrl: "https://tax-loss-harvesting-roan.vercel.app/",
      image: "/projects/tax.jpg"
    },
    {
      id: 3,
      title: "Task Manager Application",
      description: "A full-stack task management application designed to manage tasks through a React frontend and Spring Boot backend.",
      techStack: ["React", "Spring Boot", "REST API", "Java", "Database"],
      features: ["Task creation", "Task updates", "Task deletion", "REST API integration", "Frontend/backend communication"],
      githubUrl: "",
      liveUrl: "",
      image: "/projects/task.jpg"
    }
  ],
  experience: [
    {
      id: 1,
      role: "Full Stack Development Intern",
      company: "GNCIPL – Global Next Consulting India Private Limited",
      duration: "Mar – May 2026",
      location: "Remote",
      description: "Developed Java backend modules, integrated REST APIs with reusable React components, and used Git and GitHub for version control.",
      tags: ["Java", "React.js", "REST APIs", "Git", "GitHub"],
      highlights: [
        "Developed backend modules using object-oriented programming principles.",
        "Built reusable React components connected to backend services."
      ]
    },
    {
      id: 3,
      role: "Software Intern",
      company: "Banaras Locomotive Works (BLW), Indian Railways",
      duration: "Jun – Jul 2025",
      location: "Varanasi, Uttar Pradesh",
      description: "Analyzed Locomotive Technical Software (LTS) workflows and documented industrial software processes to understand how enterprise applications support locomotive manufacturing.",
      tags: ["Locomotive Technical Software", "Workflow Analysis", "Technical Documentation"],
      highlights: [
        "Analyzed Locomotive Technical Software (LTS) workflows.",
        "Documented industrial software workflows and technical processes."
      ]
    }
  ],
  education: [
    {
      id: 1,
      degree: "B.Tech – Information Technology",
      institution: "University Institute of Engineering and Technology",
      university: "Chhatrapati Shahu Ji Maharaj University, Kanpur",
      duration: "2023–2027",
    }
  ],
  achievements: [
    "Full Stack Web Development Internship",
    "Industrial Internship - BLW",
    "Technical certifications"
  ],
  contact: {
    email: "v8004282@gmail.com",
  }
};
