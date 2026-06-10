// Central content for the portfolio, sourced from Profile (resume) and projects.

export const profile = {
  name: "Muhammad Faraz Ali",
  title: "Product Engineer · Generative AI & LLM Engineer",
  location: "Lahore, Punjab, Pakistan",
  email: "mfarazali.work@gmail.com",
  phone: "+92 332 9377796",
  linkedin: "https://www.linkedin.com/in/m-faraz-ali",
  tagline:
    "Building enterprise-grade AI systems — from multi-agent orchestration to RAG and foundation models.",
  summary: [
    "I'm a Computer Science graduate and AI engineer specializing in Generative AI and Large Language Models. Through research at the Al-Khawarizmi Institute of Computer Sciences, I gained deep hands-on experience with LangChain, RAG systems, and foundation model development — with a particular focus on healthcare applications.",
    "My expertise spans many AI domains, from fine-tuning large language models to implementing Vision Transformers and shipping enterprise-grade AI solutions. I pair theoretical grounding with practical implementation across retrieval-augmented generation, neural networks, and natural language processing.",
    "I blend technical depth with strong problem-solving skills built through intensive algorithm training and real-world delivery. I'm especially passionate about advancing the practical applications of AI in healthcare and enterprise — while staying at the frontier of foundation models and their real-world deployment.",
  ],
};

export const stats = [
  { value: "5+", label: "AI systems shipped" },
  { value: "2", label: "Years engineering" },
  { value: "100+", label: "LeetCode problems solved" },
  { value: "6", label: "Languages spoken" },
];

export const experience = [
  {
    company: "Rawa'a",
    role: "Product Engineer",
    period: "Aug 2025 — Present",
    location: "Remote",
    points: [
      "Developed a multi-agent chatbot (LangGraph) delivering insights on Saudi Stock Exchange company data.",
      "Analyzed time-series data of listed Saudi companies to support data-driven decision making.",
      "Built automated web-scraping pipelines for Saudi financial news channels.",
      "Integrated news with company tickers to evaluate market impact and sentiment.",
      "Designed and maintained backend systems using FastAPI and PostgreSQL.",
    ],
  },
  {
    company: "Single Solution",
    role: "Associate Backend Engineer",
    period: "Jan 2024 — Apr 2025",
    location: "Lahore",
    points: [
      "Designed and implemented RESTful APIs using FastAPI, ensuring scalability and performance.",
      "Integrated PostgreSQL / MySQL / SQLite via SQLAlchemy for efficient data modeling and queries.",
      "Conducted extensive manual QA testing in an Ubuntu environment with thorough documentation.",
      "Optimized API endpoints for low latency and high throughput.",
      "Implemented asynchronous programming to handle concurrent requests effectively.",
    ],
  },
  {
    company: "Al-Khawarizmi Institute of Computer Science (KICS), UET Lahore",
    role: "GenAI Intern",
    period: "Apr 2024 — Aug 2024",
    location: "Lahore",
    points: [
      "Fine-tuned Llama 2 on a custom text dataset.",
      "Authored reports on multiple research papers covering AI in healthcare.",
      "Evaluated LLM models with LangChain across multiple performance parameters.",
      "Refined and tested CNN-based classification models, improving accuracy and robustness.",
    ],
  },
  {
    company: "Xavor Corporation",
    role: "Generative AI Bootcamp",
    period: "Jun 2024 — Aug 2024",
    location: "Lahore",
    points: [
      "Intensive hands-on training in Generative AI, LLMs, and applied production workflows.",
    ],
  },
  {
    company: "University of Engineering and Technology, Lahore",
    role: "Teaching Assistant",
    period: "Nov 2022 — Jul 2023",
    location: "Lahore",
    points: [
      "Teaching Assistant for Object Oriented Programming (Apr 2023 — Jul 2023).",
      "Teaching Assistant for Functional Programming (Nov 2022 — Mar 2023).",
    ],
  },
];

export const projects = [
  {
    title: "AI-Assisted Charting for Registered Nurses",
    org: "Xavor Corporation",
    tag: "Healthcare AI",
    blurb:
      "A mobile app that cuts documentation burden during code scenarios — high-stakes emergencies where manual charting falls behind. It captures clinical events through real-time speech recognition and turns raw spoken input into structured, accurate clinical documentation.",
    highlights: [
      "Real-time speech recognition with OpenAI Whisper",
      "GPT-5 generates structured clinical notes from speech",
      "Multi-patient profiles with clean PDF report export",
    ],
    stack: ["Flutter", "OpenAI Whisper", "GPT-5", "PDF Export", "LLMs"],
  },
  {
    title: "ElCommerciate — AI-Powered E-Commerce Platform",
    org: "Freelance · UET Lahore",
    tag: "Generative AI",
    blurb:
      "An AI-powered e-commerce platform that enhances online shopping through intelligent product discovery, personalized recommendations, and a conversational shopping assistant that understands preferences and guides purchasing decisions.",
    highlights: [
      "Graph-based workflow orchestration with LangGraph",
      "Contextual memory and tool integrations for natural dialogue",
      "Vector search + RAG for product discovery at scale",
    ],
    stack: ["LangGraph", "FastAPI", "MongoDB", "Python", "RAG", "Vector Search", "AI Agents"],
  },
  {
    title: "Rawi — Hierarchical Multi-Agent AI for TASI Stock Screening",
    org: "Rawa'a",
    tag: "Financial AI",
    blurb:
      "A hierarchical multi-agent AI chatbot built with LangGraph for structured financial reasoning and stock screening on the Saudi Stock Exchange (TASI). A supervisor-based architecture coordinates specialized agents to decompose and analyze financial queries.",
    highlights: [
      "Supervisor architecture coordinating specialized agents",
      "Stateful workflows for reliable, structured decision support",
      "Domain-specific screening logic for equity markets",
    ],
    stack: ["LangGraph", "LLMs", "Multi-Agent Systems", "TASI Data"],
  },
];

export const skillGroups = [
  {
    name: "Generative AI & LLMs",
    skills: ["LangGraph", "LangChain", "RAG", "AI Agents", "Multi-Agent Systems", "Fine-Tuning", "Vector Search", "GPT-5", "Llama 2"],
  },
  {
    name: "Backend & Infrastructure",
    skills: ["FastAPI", "Python", "PostgreSQL", "MySQL", "SQLAlchemy", "REST APIs", "Async Programming", "Locust"],
  },
  {
    name: "ML & Data",
    skills: ["Vision Transformers", "CNNs", "Neural Networks", "NLP", "Time-Series Analysis", "Web Scraping", "MongoDB"],
  },
  {
    name: "Engineering",
    skills: ["Flutter", "Data Structures & Algorithms", "OOP", "Functional Programming", "Manual QA"],
  },
];

export const education = {
  school: "University of Engineering and Technology, Lahore",
  degree: "Bachelor's Degree, Computer Science",
  honors: "Dean's Honour Roll",
};

export const languages = [
  { name: "Urdu", level: "Native / Bilingual" },
  { name: "Hindi", level: "Full Professional" },
  { name: "Punjabi", level: "Professional Working" },
  { name: "English", level: "Professional Working" },
  { name: "German", level: "Elementary" },
  { name: "Arabic", level: "Elementary" },
];
