export const portfolioData = {
  hero: {
    name: "Vivek Kumar Yadav",
    role: "Java Backend & Full Stack Developer",
    description: "I build scalable web applications, REST APIs, and practical software solutions using Java, Spring Boot, React, and modern web technologies.",
    resumePath: "/resume/Vivek-Kumar-Yadav-Resume.pdf",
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
      preview: "/demo1.jpg",
      description: "A browser-based editor for creating and saving designs. I connected a React canvas to Spring Boot APIs for user accounts, image uploads and design storage.",
      techStack: ["React", "Spring Boot", "MongoDB", "JWT", "Cloudinary"],
      features: ["Canvas editing", "Cloudinary image uploads", "Save and reopen designs", "Role-based access"],
      githubUrl: "https://github.com/vivekYadav129/Matty",
      liveUrl: "https://matty-design-tau.vercel.app/",
      image: "/projects/matty.jpg"
    },
    {
      id: 2,
      title: "Tax Loss Harvesting",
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
      description: "Worked on full-stack web development using React and backend/API development. Integrated databases and contributed to building practical web applications."
    },
    {
      id: 2,
      role: "Java Developer Intern",
      company: "Sysslan IT Solutions",
      description: "Engaged in Java development focusing on backend architecture with Spring Boot. Developed and integrated REST APIs while following professional software development practices."
    },
    {
      id: 3,
      role: "Industrial Internship / Exposure",
      company: "Banaras Locomotive Works (BLW), Indian Railways",
      description: "Gained valuable industrial exposure and practical understanding of large-scale engineering operations."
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
    "Java Development Internship",
    "Industrial Internship - BLW",
    "Technical certifications"
  ],
  contact: {
    email: "v8004282@gmail.com",
  }
};
