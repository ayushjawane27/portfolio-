export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  tags: string[];
  category: 'ai-ml' | 'fullstack' | 'backend';
  metrics?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Internship {
  id: string;
  role: string;
  company: string;
  period: string;
  internshipId?: string;
  bullets: string[];
  tags: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  gradeOrFocus?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  badge: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const portfolioData = {
  personal: {
    name: "Ayush Jawane",
    role: "Python Developer | Backend Development | AI/ML",
    shortRole: "Python Developer",
    tagline: "Building backend applications, integrating APIs and applying machine learning.",
    summary:
      "B.Tech student in AI and Machine Learning with a foundation in Python, object-oriented programming, REST APIs and SQL. Hands-on internship and project experience in application development, database integration, data processing and machine learning. Seeking an entry-level Python Developer role with a focus on backend application development.",
    email: "ayush.jawane27@gmail.com",
    phone: "+91-9826647678",
    location: "Rau, Indore-452001, Madhya Pradesh, India",
    linkedin: "https://linkedin.com/in/ayush-jawane",
    github: "https://github.com/ayushjawane27",
    resumeUrl: "/resume.pdf",
    college: "IPS Academy, Indore",
    degree: "B.Tech in Artificial Intelligence & Machine Learning Engineering",
    batch: "2023 – Present (Graduating 2027)",
  },

  skills: {
    programming: [
      {"name": "Python", "level": "Foundation", "desc": "Object-oriented programming, scripting and application development"},
      {"name": "Java", "level": "Foundation", "desc": "Object-oriented programming"},
      {"name": "C++", "level": "Foundation", "desc": "Programming fundamentals and problem solving"},
    ],
    libraries: [
      {"name": "NumPy", "level": "Foundation", "desc": "Numerical computing and arrays"},
      {"name": "Pandas", "level": "Foundation", "desc": "Data processing and analysis"},
      {"name": "scikit-learn", "level": "Foundation", "desc": "Machine learning and model evaluation"},
      {"name": "TensorFlow", "level": "Foundation", "desc": "Machine learning and neural networks"},
    ],
    backend: [
      {"name": "REST APIs", "level": "Foundation", "desc": "HTTP-based application interfaces"},
      {"name": "API Integration", "level": "Foundation", "desc": "Connecting applications and data services"},
    ],
    frontend: [
      {"name": "HTML5", "level": "Foundation", "desc": "Semantic page structure"},
      {"name": "CSS3", "level": "Foundation", "desc": "Responsive layouts and styling"},
      {"name": "JavaScript", "level": "Foundation", "desc": "Web interactions and frontend logic"},
      {"name": "React.js", "level": "Foundation", "desc": "Component-based frontend development"},
      {"name": "Tailwind CSS", "level": "Foundation", "desc": "Utility-first styling"},
    ],
    database: [
      {"name": "SQL", "level": "Foundation", "desc": "Queries and relational data"},
      {"name": "MySQL", "level": "Foundation", "desc": "Relational databases"},
      {"name": "PostgreSQL", "level": "Foundation", "desc": "Relational database management"},
      {"name": "Oracle Database", "level": "Foundation", "desc": "Relational database concepts"},
      {"name": "MongoDB", "level": "Foundation", "desc": "Document-oriented databases"},
    ],
    tools: [
      {"name": "Git", "level": "Foundation", "desc": "Version control"},
      {"name": "GitHub", "level": "Foundation", "desc": "Repository management"},
      {"name": "VS Code", "level": "Foundation", "desc": "Development environment"},
    ],
    competencies: [
      {"name": "OOP", "level": "Foundation", "desc": "Object-oriented programming"},
      {"name": "Data Structures", "level": "Foundation", "desc": "Organizing and manipulating data"},
      {"name": "Problem Solving", "level": "Foundation", "desc": "Logical and analytical thinking"},
      {"name": "Machine Learning", "level": "Foundation", "desc": "Model development and evaluation"},
      {"name": "NLP", "level": "Foundation", "desc": "Natural language processing"},
    ],
  },

  internships: [
    {
      id: "internpe",
      role: "Software Developer Intern",
      company: "InternPe",
      period: "23 June 2025 – 20 July 2025",
      bullets: [
        "Designed and developed an AI-powered chat application capable of generating context-aware responses using Python and NLP techniques.",
        "Implemented and optimized chatbot features using Python, Scikit-learn, and TensorFlow to improve response quality.",
        "Collaborated within an agile team to integrate AI/ML components into software applications.",
      ],
      tags: ["Python", "NLP", "Scikit-learn", "TensorFlow", "Agile"],
    },
    {
      id: "maincrafts",
      role: "AI/ML Intern",
      company: "Maincrafts Technology",
      period: "20 June 2026 – 05 July 2026",
      internshipId: "MT6608",
      bullets: [
        "Completed an internship in Artificial Intelligence and Machine Learning and contributed to projects.",
      ],
      tags: ["AI / ML"],
    },
  ] as Internship[],

  projects: [
    {
      id: "ai-chat-processor",
      title: "AI Chat Processor",
      subtitle: "Context-Aware Intelligent Chatbot & API",
      category: "ai-ml",
      description:
        "Developed a chatbot for intent classification and context-aware responses using machine learning and natural language processing. Exposed chatbot functionality through a REST API.",
      bullets: [
        "Implemented intent classification using machine learning and NLP.",
        "Developed context-aware responses.",
        "Exposed chatbot functionality through a REST API.",
      ],
      tags: ["Python", "NLP", "Machine Learning", "REST API", "Scikit-Learn"],
      metrics: "Intent classification and context-aware responses",
    },
    {
      id: "predictive-model-eval",
      title: "Predictive Model Evaluation System",
      subtitle: "Machine Learning Metrics & Visualization Dashboard",
      category: "ai-ml",
      description:
        "Built a web dashboard to visualize model performance, confusion matrices and training accuracy curves. Integrated backend services with an HTML, CSS and JavaScript interface.",
      bullets: [
        "Visualized model performance through confusion matrices and training accuracy curves.",
        "Integrated backend services with the web dashboard.",
        "Built the interface using HTML, CSS and JavaScript.",
      ],
      tags: ["Python", "HTML5", "CSS3", "JavaScript", "Data Visualization", "Scikit-Learn"],
      metrics: "Model performance visualization",
    },
    {
      id: "trial-equity-backtesting",
      title: "Trial Equity Backtesting Platform",
      subtitle: "Quantitative Financial Analytics on 115 NSE Stocks",
      category: "backend",
      description:
        "Developed a financial analytic platform to evaluate trading strategies using historical market data. Integrated OHLCV and financial data for 115 NSE stocks for historical strategy analysis.",
      bullets: [
        "Integrated high-density OHLCV time-series data for 115 National Stock Exchange (NSE) securities.",
        "Implemented strategy execution, profit and loss calculations and portfolio performance analysis.",
        "Designed backend API and database workflows.",
      ],
      tags: ["Python", "Financial Analytics", "OHLCV", "115 NSE Stocks", "SQL Database", "Algorithms"],
      metrics: "Historical backtest simulation across 115 NSE equity tickers",
    },
    {
      id: "divya-yatri",
      title: "Divya-Yatri",
      subtitle: "Smart Pilgrimage Assistance & Planning Platform",
      category: "fullstack",
      description:
        "Developed a web-based platform to simplify pilgrimage planning and provide relevant destination information. Designed user-focused workflows for destination discovery, trip planning, and pilgrimage assistance.",
      bullets: [
        "Designed destination discovery and pilgrimage planning workflows.",
        "Integrated APIs and database functionality to manage application data.",
        "Designed accessible workflows for trip planning.",
      ],
      tags: ["Web Technologies", "REST APIs", "Database Integration", "UI/UX", "Travel Tech"],
      metrics: "Destination discovery and trip planning",
    },
  ] as Project[],

  education: [
    {
      id: "btech",
      degree: "Bachelor of Technology — AI & Machine Learning Engineering",
      institution: "IPS Academy, Indore",
      period: "2023 – Present (Class of 2027)",
      gradeOrFocus: "Artificial intelligence and machine learning engineering.",
    },
    {
      id: "hsc",
      degree: "HSC — Science",
      institution: "HSM Global Public School, Bilaspur",
      period: "2022 – 2023",
      gradeOrFocus: "Strong foundational curriculum in Physics, Chemistry, and Advanced Mathematics.",
    },
  ] as Education[],

  certifications: [
    {
      id: "hp-life",
      title: "Effective Presentation",
      issuer: "HP LIFE Online Course",
      badge: "Professional Communication",
    },
    {
      id: "rdbms-postgres",
      title: "RDBMS PostgreSQL Training",
      issuer: "Database Management Certification",
      badge: "Database Systems",
    },
    {
      id: "division-quiz",
      title: "Division Level Quiz",
      issuer: "Academic Excellence Recognition",
      badge: "Excellence Award",
    },
  ] as Certification[],

  softSkills: [
    "Leadership",
    "Team Management",
    "Technical Communication",
    "Analytical Thinking",
    "Algorithmic Problem-Solving",
    "Critical Thinking",
  ],

  languages: [
    { name: "English", proficiency: "Professional Proficiency" },
    { name: "Hindi", proficiency: "Native Proficiency" },
  ],

  voiceTourScript: [
    {
      section: "hero",
      title: "Welcome to Ayush Jawane's Portfolio",
      text: "Hello and welcome! I am Ayush Jawane, a B.Tech AI and Machine Learning student at IPS Academy, Indore, seeking an entry-level Python Developer role focused on backend applications.",
    },
    {
      section: "about",
      title: "About Ayush",
      text: "Ayush has a foundation in Python, object-oriented programming, REST APIs and SQL, with hands-on experience in application development, data processing and machine learning.",
    },
    {
      section: "skills",
      title: "Technical Skills",
      text: "Ayush's skills include Python, Java, C++, NumPy, Pandas, scikit-learn, TensorFlow, REST APIs, SQL, MySQL, PostgreSQL, Oracle Database, MongoDB, HTML, CSS, JavaScript, React, Tailwind CSS, Git and GitHub.",
    },
    {
      section: "internships",
      title: "Professional Internships",
      text: "Ayush has completed internships as a Software Developer Intern at InternPe, where he engineered an AI-powered conversational chatbot with NLP and TensorFlow, and an AI/ML Internship at Maincrafts Technology.",
    },
    {
      section: "projects",
      title: "Featured Engineering Projects",
      text: "His portfolio highlights four major engineering solutions: the AI Chat Processor, the Predictive Model Evaluation System, the Divya-Yatri pilgrimage platform, and the Trial Equity Backtesting Platform analyzing 115 NSE stocks.",
    },
    {
      section: "resume",
      title: "Official Resume",
      text: "You can view Ayush's single-page Python Developer resume directly embedded right here on the website, or download the official PDF with a single click.",
    },
    {
      section: "contact",
      title: "Get In Touch",
      text: "Ayush is based in Rau, Indore and is actively seeking entry-level Python Developer roles. You can download his updated resume, email him directly, or connect with him on LinkedIn.",
    },
  ],

  faq: [
    {
      question: "What is Ayush's core technical stack?",
      answer: "Ayush focuses on Python backend development and has a foundation in REST APIs, API integration, SQL, NumPy, Pandas, scikit-learn and TensorFlow. His frontend skills include HTML5, CSS3, JavaScript, React.js and Tailwind CSS.",
      category: "Skills",
    },
    {
      question: "Where is Ayush studying and what is his batch?",
      answer: "Ayush is pursuing his Bachelor of Technology in Artificial Intelligence & Machine Learning Engineering at IPS Academy in Indore, Madhya Pradesh. He is part of the 2023–Present batch graduating in 2027.",
      category: "Education",
    },
    {
      question: "What internships has Ayush completed?",
      answer: "Ayush completed a Software Developer Internship at InternPe (June–July 2025), where he built an NLP-based AI chatbot with Python and TensorFlow. He also completed an AI/ML Internship at Maincrafts Technology (Internship ID: MT6608).",
      category: "Experience",
    },
    {
      question: "What are Ayush's main projects?",
      answer: "Ayush has built 4 key projects: 1) AI Chat Processor (Python NLP chatbot with REST API), 2) Predictive Model Evaluation System (accuracy and confusion matrix dashboard), 3) Divya-Yatri (Smart pilgrimage assistance and planning platform), and 4) Trial Equity Backtesting Platform (quantitative OHLCV analytics for 115 NSE stocks).",
      category: "Projects",
    },
    {
      question: "How can I download Ayush's resume?",
      answer: "You can download Ayush's updated resume PDF directly by clicking the 'Download Resume' button in the navigation or Hero section, or by visiting /resume.pdf.",
      category: "Resume",
    },
    {
      question: "How can recruiters contact Ayush?",
      answer: "Recruiters can email Ayush directly at ayush.jawane27@gmail.com, call +91-9826647678, or connect on LinkedIn at https://linkedin.com/in/ayush-jawane.",
      category: "Contact",
    },
  ] as FAQItem[],
};
