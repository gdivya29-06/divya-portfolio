// ============================================
// PORTFOLIO CONTENT — edit everything here
// ============================================

export const profile = {
  name: "Gummala Divya",
  tagline: "CS (AI & ML) Student · AI-Powered Full Stack Developer",
  location: "Chennai, Tamil Nadu, India",
  email: "gummaladivya16@gmail.com",
  phone: "+91 7635916542",
  github: "https://github.com/gdivya29-06",
  linkedin: "https://www.linkedin.com/in/gummala-divya-92388b371/",
  resumeUrl: "/divya-portfolio/Divya_Resume.pdf",
  bio: "I'm a Computer Science student specializing in Artificial Intelligence and Machine Learning with a passion for building modern, user-centric web applications. I enjoy developing full-stack projects using React, Python, and FastAPI while exploring AI technologies to solve real-world problems. Currently seeking Software Engineering and Frontend/Full Stack internship opportunities where I can contribute, learn, and grow as a developer.",
}

export const skills = {
  "Programming Languages": ["Python", "JavaScript (ES6+)", "Java", "SQL", "HTML5", "CSS3"],
  "Frontend": ["React.js", "Vite", "Tailwind CSS", "Responsive Design", "Framer Motion", "React Router", "REST API Integration"],
  "Backend": ["FastAPI", "Node.js (Basics)", "Express.js (Basics)", "REST APIs"],
  "Database": ["MySQL", "SQLite", "ChromaDB (Vector DB)"],
  "AI / ML": ["OpenAI API", "RAG", "Prompt Engineering", "LLM Applications", "ML Fundamentals", "Computer Vision Basics"],
  "Developer Tools": ["Git", "GitHub", "VS Code", "Postman", "Figma", "Vercel", "GitHub Pages"],
  "Core CS": ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Architecture"],
}

export const projects = [
  {
    id: "scholaros",
    name: "ScholarOS",
    featured: true,
    description:
      "An AI-powered study assistant that helps students learn smarter using personalized tutoring, quiz generation, flashcards, and intelligent document retrieval. Built with a multi-agent RAG architecture for contextual learning from uploaded notes and PDFs.",
    tech: ["React", "FastAPI", "Python", "OpenAI API", "ChromaDB", "Vite", "Git"],
    highlights: [
      "Multi-Agent RAG Pipeline",
      "AI Tutor (PIKU)",
      "PDF Upload & Intelligent Retrieval",
      "Flashcard Generator",
      "Quiz Generation",
      "Adaptive Learning Modes",
      "Exam Revision Support",
    ],
    github: null, // add when public
    live: null, // add when deployed
    badge: "🏆 Featured Build",
  },
  {
    id: "fridgetofork",
    name: "Fridge to Fork",
    featured: false,
    description:
      "An AI smart recipe generator that reduces food waste by suggesting recipes based on ingredients available at home. Solo-built and deployed — 7 screens, 10+ features, no template or starter kit.",
    tech: ["React.js", "JavaScript", "HTML", "CSS", "OpenAI API", "REST API"],
    highlights: [
      "5 personalisation filters (diet, allergies, equipment, freshness, recipe type)",
      "6 AI recipes generated in under 60 seconds",
      "AI cooking chatbot",
      "Personal cookbook + favourites + shopping list",
      "Per-recipe YouTube video pairing",
    ],
    github: null,
    live: null,
    badge: "🚀 Solo Build · Deployed on Vercel",
  },
  {
    id: "legalease",
    name: "LegalEase India",
    featured: false,
    description:
      "An AI legal document analyzer that makes Indian legal documents accessible to non-lawyers — summaries, risk scoring, section breakdowns, AI chat, and lawyer suggestions, in 10 Indian languages.",
    tech: ["React.js", "JavaScript", "HTML", "CSS", "Google Gemini 1.5 Flash API", "REST API"],
    highlights: [
      "6 output types: summary, risk highlights, risk score, section breakdown, AI chat, lawyer suggestions",
      "Multilingual output across 10 Indian languages",
      "Risk scoring system (out of 10) with plain-language clause breakdowns",
      "Location-based lawyer suggestions by document type",
    ],
    github: null,
    live: null,
    badge: "⚖️ Solo Build",
  },
  {
    id: "gigshield",
    name: "GigShield",
    featured: false,
    description:
      "An AI parametric income insurance platform targeting income protection for 15M+ gig workers in India, only 2% of whom currently have formal income coverage.",
    tech: ["Python", "AI/ML", "Data Analysis"],
    highlights: [
      "Parametric payout engine — reduces claims processing from 5 manual steps to 0",
      "Auto-triggered payouts based on predefined real-world conditions",
    ],
    github: null,
    live: null,
    badge: "🛡️ Guidewire DEVTrails 2026 · In Progress",
  },
  {
    id: "ai-consulting-site",
    name: "AI Consulting Corporate Website",
    featured: false,
    description:
      "A cinematic, dark-themed AI consulting corporate website. Led UI/UX and frontend development — shortlisted at Webathon 3.0 from hundreds of competing teams.",
    tech: ["React.js", "Three.js", "GSAP", "JavaScript", "HTML", "CSS"],
    highlights: [
      "3D interactive visuals with Three.js + GSAP scroll animations across 5+ sections",
      "Reusable, fully responsive React component architecture",
    ],
    github: null,
    live: null,
    badge: "🎬 Webathon 3.0 · Shortlisted",
  },
  {
    id: "isro-hackathon",
    name: "Bharatiya Antariksh Hackathon Project",
    featured: false,
    description:
      "A team solution for a real-world space technology problem, developed through research, design, and prototyping at a national-level hackathon.",
    tech: ["React", "Python", "Research", "UI/UX Design"],
    highlights: ["National-level hackathon participation", "Team collaboration", "Technical presentation"],
    github: null,
    live: null,
    badge: "🚀 Hackathon Participant",
  },
]

// Timeline is rendered newest-first
export const timeline = [
  {
    date: "2026 – Present",
    title: "Frontend Engineering Internship Applicant",
    org: null,
    type: "goal",
    description:
      "Applying for Frontend and Full Stack Engineering internships while continuously building production-ready projects and strengthening React, AI, and backend development skills.",
  },
  {
    date: "2026",
    title: "Bharatiya Antariksh Hackathon",
    org: "Team Member",
    type: "hackathon",
    description:
      "Collaborated with a multidisciplinary team to design and present a technology solution for a national-level hackathon. Prepared technical documentation, presentation materials, and prototype concepts.",
  },
  {
    date: "2025 – Present",
    title: "Volunteer Teacher",
    org: "RHA Family NGO",
    type: "volunteer",
    description:
      "Teach Mathematics and English to students from Classes 3–7 during weekend community sessions, helping strengthen foundational academic skills through interactive learning.",
  },
  {
    date: "2025",
    title: "Smart India Hackathon (SIH)",
    org: "Participant · Shortlisted Round 2, national level (6-member team, 1L+ applicants)",
    type: "hackathon",
    description: "Worked in a collaborative environment to solve real-world problem statements — ideation, solution planning, and project development.",
  },
  {
    date: "2024 – 2025",
    title: "Events Team Member",
    org: "Cherry+ Network, SRMIST",
    type: "activity",
    description: "Contributed to planning and execution of campus tech events across 2 semesters, driving student community engagement.",
  },
  {
    date: "2024 – Present",
    title: "B.Tech CSE (AI & ML)",
    org: "SRM Institute of Science and Technology · CGPA 8.89/10",
    type: "education",
    description: "Actively building AI-powered web applications, participating in hackathons, and strengthening full-stack development skills.",
  },
]

export const characterClass = {
  race: "Human Developer",
  class: "Full-Stack Mage · AI Specialization",
  guild: "SRM Institute of Science and Technology",
  alignment: "Chaotic Good Builder",
}

// Playful ability-score framing of real strengths (out of 10)
export const abilityScores = [
  { label: "Frontend Craft", stat: "STR", score: 9 },
  { label: "AI / ML Magic", stat: "INT", score: 9 },
  { label: "Backend & APIs", stat: "DEX", score: 7 },
  { label: "Problem Solving", stat: "WIS", score: 8 },
  { label: "Collaboration", stat: "CHA", score: 8 },
]

export const quickFacts = [
  { label: "Education", value: "B.Tech CSE (AI & ML), SRMIST — CGPA 8.89" },
  { label: "Currently", value: "Seeking SWE / Frontend / Full Stack internships" },
  { label: "Languages", value: "English, Hindi, Telugu, Bengali, Assamese" },
  { label: "Playstyle", value: "Solo-shipped 2 full-stack AI products, 7+ screens each" },
]

export const certifications = [
  "Google Cloud Gen AI Academy — APAC Edition, Cohort 2 (In Progress)",
  "NPTEL – Artificial Intelligence: Knowledge Representation",
  "NPTEL – Introduction to Database Systems",
  "NPTEL – Fundamentals of Object-Oriented Programming",
  "NPTEL – Programming in Java",
]

export const achievements = [
  "Shortlisted for Round 2 — Smart India Hackathon (SIH) 2025, national level, among 1L+ applicants",
  "Shortlisted — Webathon 3.0 (Team Codepiece) for an AI consulting website built with React.js, Three.js, and GSAP",
  "Selected participant — Amazon Nova Hackathon and Guidewire DEVTrails 2026, 2 national-level AI competitions in 1 academic year",
]
