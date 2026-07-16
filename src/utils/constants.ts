// Portfolio Constants & Data

export const PROFILE = {
  name: "Mandava Purna Venkata Sai Sumanth",
  email: "sumanthmandava54@gmail.com",
  phone: "9848492239",
  location: "Guntur, Andhra Pradesh",
  github: "https://github.com/sumanth_mandava_07",
  linkedin: "https://linkedin.com/in/sumanth-mandava-51a414367",
  leetcode: "https://leetcode.com/sumanth_mandava_07",
  instagram: "https://instagram.com/sumanth_mandava_07",
  titles: [
    "Backend Developer",
    "Java Developer",
    "AI Enthusiast"
  ],
  bio: "I am a Backend Developer passionate about building scalable APIs, AI-powered applications, and modern web solutions. Currently pursuing B.Tech in Information Technology with strong skills in Java, PostgreSQL, Node.js, AI Agents, and Cloud technologies."
};

export const SKILL_CATEGORIES = [
  {
    name: "Backend",
    skills: [
      { name: "Java", level: 90 },
      { name: "Node.js", level: 80 }
    ]
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", level: 75 },
      { name: "Next.js", level: 70 },
      { name: "Tailwind CSS", level: 85 },
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 75 }
    ]
  },
  {
    name: "Database",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 80 }
    ]
  },
  {
    name: "AI & ML",
    skills: [
      { name: "OpenAI", level: 80 },
      { name: "CrewAI", level: 80 },
      { name: "LangChain", level: 75 },
      { name: "RAG", level: 80 },
      { name: "Vector Databases", level: 75 },
      { name: "scikit-learn", level: 80 }
    ]
  },
  {
    name: "Cloud & Dev",
    skills: [
      { name: "Docker", level: 70 },
      { name: "Git & GitHub", level: 85 },
      { name: "Vercel", level: 80 },
      { name: "AWS Basics", level: 60 }
    ]
  }
];

export const PROJECTS = [
  {
    id: "proj-1",
    title: "AI Multi-Agent Content Pipeline",
    description: "An automated multi-agent content generation and publishing pipeline using CrewAI, LangChain, and Java. It features context-aware research agents, autonomous writers, and editors that produce and refine high-quality technical contents powered by RAG.",
    image: "/images/project-ai-pipeline.webp",
    tech: ["CrewAI", "OpenAI", "Node.js", "Java", "RAG", "Vector DB"],
    github: "https://github.com/sumanth_mandava_07",
    demo: "#"
  },
  {
    id: "proj-2",
    title: "Healthcare Predictive Analytics",
    description: "An end-to-end healthcare predictive analytics system to assess Heart Disease and Diabetes Risk using ML classification models (Logistic Regression, Random Forest). Includes feature importance analysis, data engineering pipelines, and an interactive real-time dashboard.",
    image: "/images/project-healthcare.webp",
    tech: ["Python", "scikit-learn", "Pandas", "NumPy", "HTML", "Chart.js"],
    github: "https://github.com/Sumanthmandava07/Healthcare-Analytics",
    demo: "#"
  },
  {
    id: "proj-3",
    title: "Reservation System (Java)",
    description: "A beginner-friendly Java project implementing a console-based reservation system. Employs core OOP principles (Classes and Objects), ArrayList for dynamic data management, and Scanner console inputs to make, view, or cancel reservations with auto-generated IDs.",
    image: "/images/project-kiosk.webp",
    tech: ["Java", "OOP", "ArrayList", "Scanner"],
    github: "https://github.com/Sumanthmandava07",
    demo: "#"
  },
  {
    id: "proj-4",
    title: "Stock Price Prediction Pipeline",
    description: "A chronological stock forecasting pipeline engineered with predictive features (Price Change, Moving Averages, Daily Range). Achieved optimal model scores with feature analytics highlighting key market triggers, visualized on a multi-panel interactive chart dashboard.",
    image: "/images/project-stock.webp",
    tech: ["Python", "scikit-learn", "Pandas", "Matplotlib", "NumPy"],
    github: "https://github.com/Sumanthmandava07/stock_prediction",
    demo: "#"
  }
];

export const EXPERIENCE_TIMELINE = [
  {
    type: "internship",
    title: "Data Analytics Intern",
    organization: "Data Analytics Org",
    date: "01/2026 - 02/2026",
    description: "Developed a Healthcare Predictive Analytics Dashboard using Scikit-Learn. Performed data cleaning, normalization, feature engineering, and model evaluation (Logistic Regression & Random Forest) on UCI & Kaggle datasets. Designed real-time risk assessment views and charts.",
    icon: "briefcase"
  },
  {
    type: "achievement",
    title: "B.Tech in IT (Pursuing)",
    organization: "RVR & JC College of Engineering",
    date: "2024 - 2028",
    description: "Pursuing Bachelor of Technology in Information Technology, Chowdavaram. Maintaining an outstanding CGPA of 8.51. Actively participating in programming labs and developing advanced backend engineering projects.",
    icon: "education"
  },
  {
    type: "journey",
    title: "Problem Solving & ML Specialization",
    organization: "Self-driven",
    date: "2024 - Present",
    description: "Immersive learning of Data Structures & Algorithms, Java, and Machine Learning. Practicing on LeetCode and building pipelines for predictive forecasting models, stock analytics, and multi-agent AI structures.",
    icon: "code"
  },
  {
    type: "education",
    title: "Intermediate - MPC",
    organization: "Sri Chaitanya Junior College",
    date: "2022 - 2024",
    description: "Completed Intermediate education with MPC stream, achieving an exceptional score of 93.5%.",
    icon: "education"
  },
  {
    type: "education",
    title: "SSC (Schooling)",
    organization: "Bhashyam High School",
    date: "2022",
    description: "Completed secondary school certificate with an outstanding percentage of 92.16% at Guntur.",
    icon: "education"
  }
];

export const LEETCODE_STATS = {
  solved: 100,
  streak: 120,
  rating: 1650,
  badges: ["50 Days Badge 2026", "100 Days Badge 2026", "Knight (Candidate)"]
};

export const CERTIFICATIONS = [
  {
    title: "Python Programming",
    issuer: "Solo Learn",
    date: "2024",
    credential: "#"
  },
  {
    title: "JAVA Programming",
    issuer: "Solo Learn",
    date: "2024",
    credential: "#"
  },
  {
    title: "Spring Boot Microservices",
    issuer: "Self-study Cert",
    date: "2025",
    credential: "#"
  },
  {
    title: "Generative AI Agents",
    issuer: "DeepLearning.AI",
    date: "2025",
    credential: "#"
  }
];
