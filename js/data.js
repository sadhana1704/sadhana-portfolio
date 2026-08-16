/**
 * ============================================================================
 * PORTFOLIO DATA CONFIGURATION - SADHANA SARAVANAN
 * ============================================================================
 * You can easily edit any text, add new projects, update skills, or modify links
 * in this file. The website UI will automatically update based on this data!
 */

const PORTFOLIO_DATA = {
  personal: {
    name: "Sadhana Saravanan",
    role: "Computer Science Student | Full-Stack Developer | AI Enthusiast",
    shortBio: "2nd-year CSE student passionate about crafting clean full-stack web applications and exploring practical AI-driven digital solutions that solve real problems.",
    college: "SNS College of Technology",
    degree: "Bachelor of Engineering — Computer Science and Engineering",
    year: "2nd Year",
    location: "Coimbatore, Tamil Nadu, India",
    statusBadge: "Open to Internships & Freelance Projects",
    email: "sadhanasaravv@gmail.com",
    github: "https://github.com/sadhanasaravanan",
    linkedin: "https://www.linkedin.com/in/sadhana-saravv/",
    avatar: "assets/profile.jpg",
    stats: [
      { label: "Academic Focus", value: "B.E. CSE (2nd Year)", icon: "graduation" },
      { label: "Core Projects", value: "3+ Built", icon: "code" },
      { label: "Hackathons", value: "4+ Competed", icon: "trophy" },
      { label: "Leadership", value: "Executive Member", icon: "users" }
    ]
  },

  about: {
    heading: "About Me",
    subheading: "Aspiring Engineer with a Passion for Building Practical Digital Solutions",
    paragraphs: [
      "Hello! I'm <strong>Sadhana Saravanan</strong>, a 2nd-year Computer Science and Engineering student at SNS College of Technology. My journey in technology is driven by curiosity, a strong problem-solving mindset, and an eagerness to turn conceptual ideas into functioning, user-friendly software.",
      "I specialize in full-stack web development using <strong>Python, Django, HTML, and CSS</strong>, alongside hands-on exploration of emerging <strong>AI tools, prompt engineering, and computer vision fundamentals</strong>. I actively participate in hackathons to test my skills against real-world problem statements, collaborate with diverse teams, and rapidly build functional prototypes.",
      "Beyond coding, I actively contribute as an <strong>Executive Member</strong> in student leadership and conduct peer AI bootcamps and technical workshops. I believe in continuous learning, clean code architecture, clear communication, and building reliable software solutions."
    ],
    highlights: [
      { icon: "code", title: "Full-Stack Development", desc: "Building responsive web apps, backend logic with Django, and role-based portals." },
      { icon: "cpu", title: "AI Exploration", desc: "Experimenting with AI workflows, computer vision basics (OpenCV/MediaPipe), and prompt engineering." },
      { icon: "award", title: "Hackathon Competitor", desc: "Active participant in national hackathons (NASA Space Apps, TNWISE, Oblivion, HackNext)." },
      { icon: "users", title: "Leadership & Community", desc: "Executive member organizing tech workshops and mentoring peers in AI fundamentals." }
    ]
  },

  education: {
    degree: "Bachelor of Engineering (B.E.) in Computer Science and Engineering",
    institution: "SNS College of Technology",
    duration: "2024 — 2028 (Currently in 2nd Year)",
    location: "Tamil Nadu, India",
    focusAreas: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java, Python)",
      "Database Management Systems",
      "Web Technologies & Software Engineering"
    ]
  },

  skills: {
    categories: [
      {
        id: "programming",
        name: "Programming Languages",
        icon: "terminal",
        items: [
          { name: "Python", level: "Proficient", icon: "python", tag: "Primary" },
          { name: "Java", level: "Intermediate", icon: "java", tag: "OOP & DSA" }
        ]
      },
      {
        id: "web",
        name: "Web Development",
        icon: "layout",
        items: [
          { name: "HTML5", level: "Advanced", icon: "html", tag: "Semantic UI" },
          { name: "CSS3", level: "Advanced", icon: "css", tag: "Responsive & Flex/Grid" },
          { name: "Django", level: "Proficient", icon: "django", tag: "Backend & Auth" },
          { name: "JavaScript", level: "Intermediate", icon: "js", tag: "Frontend Logic" }
        ]
      },
      {
        id: "database",
        name: "Databases",
        icon: "database",
        items: [
          { name: "SQLite", level: "Proficient", icon: "sqlite", tag: "Relational" },
          { name: "MongoDB", level: "Intermediate", icon: "mongodb", tag: "NoSQL / Documents" }
        ]
      },
      {
        id: "ai",
        name: "AI & Emerging Tech",
        icon: "sparkles",
        items: [
          { name: "AI Tools & APIs", level: "Hands-on", icon: "ai", tag: "Productivity & Integrations" },
          { name: "Prompt Engineering", level: "Advanced", icon: "chat", tag: "Context Optimization" },
          { name: "Computer Vision Basics", level: "Foundational", icon: "eye", tag: "OpenCV & MediaPipe" }
        ]
      },
      {
        id: "tools",
        name: "Developer Tools",
        icon: "tool",
        items: [
          { name: "Git", level: "Proficient", icon: "git", tag: "Version Control" },
          { name: "GitHub", level: "Proficient", icon: "github", tag: "Collaboration" },
          { name: "VS Code", level: "Advanced", icon: "vscode", tag: "Primary IDE" }
        ]
      },
      {
        id: "other",
        name: "Design & Professional Skills",
        icon: "star",
        items: [
          { name: "Canva", level: "Advanced", icon: "canva", tag: "Visual Assets" },
          { name: "Presentation Design", level: "Proficient", icon: "slide", tag: "Pitch & Technical Decks" },
          { name: "Communication", level: "Strong", icon: "message", tag: "Client & Team" },
          { name: "Teamwork & Leadership", level: "Proven", icon: "leadership", tag: "Executive Experience" }
        ]
      }
    ]
  },

  projects: [
    {
      id: "edutrack",
      title: "EduTrack — Student Attendance Management Portal",
      badge: "Full-Stack Portal",
      category: "web",
      featured: true,
      tagline: "Role-based academic attendance and record management platform.",
      description: "A comprehensive role-based attendance management portal designed to streamline academic tracking. Features dedicated authentication tiers and interfaces for Principals, Teachers, and Students, enabling automated record-keeping and attendance reporting.",
      technologies: ["Python", "Django", "HTML5", "CSS3", "SQLite"],
      features: [
        "Three-tier role-based access control (Principal, Teacher, Student)",
        "Daily attendance recording and automatic percentage calculation",
        "Student profile directory and department-level filters",
        "Exportable summary reports and administrative analytics dashboard"
      ],
      github: "https://github.com/sadhanasaravanan/edutrack-portal",
      demo: "#",
      icon: "graduation-cap",
      accentColor: "#6366F1"
    },
    {
      id: "agrisense-ai",
      title: "AgriSense AI — Precision Agriculture Decision Support",
      badge: "AI & Decision Support",
      category: "ai",
      featured: true,
      tagline: "Empowering farmers with data-driven crop and soil decision insights.",
      description: "A precision agriculture decision-support system engineered to assist farmers in making informed agricultural choices. Utilizes data-driven insights and AI models to analyze soil conditions, weather patterns, and recommend optimal crops for sustainable yield.",
      technologies: ["Python", "Machine Learning", "AI Decision Models", "HTML/CSS", "Data Analytics"],
      features: [
        "Crop suitability recommendation based on soil and seasonal parameters",
        "Weather trend analysis and advisory alerts for preventive farming",
        "Simple, farmer-centric intuitive interface with multilingual support potential",
        "Pest and risk assessment guidance module"
      ],
      github: "https://github.com/sadhanasaravanan/agrisense-ai",
      demo: "#",
      icon: "sprout",
      accentColor: "#10B981"
    },
    {
      id: "burn-ex",
      title: "Burn-Ex — AI-Based Calorie Estimation & Activity Analysis",
      badge: "Computer Vision & AI",
      category: "ai",
      featured: true,
      tagline: "Real-time posture and calorie expenditure tracking using computer vision.",
      description: "An innovative AI-powered fitness monitoring system built to estimate real-time calorie expenditure and analyze physical activity and fatigue patterns using pose detection and vision algorithms.",
      technologies: ["React.js", "Vite", "Tailwind CSS", "Flask", "Python", "OpenCV", "MediaPipe", "Chart.js"],
      features: [
        "Real-time skeletal landmark detection using MediaPipe pose estimation",
        "Automated exercise rep counting and calorie estimation formulas",
        "Interactive analytics dashboard showing session fatigue and duration via Chart.js",
        "Flask backend communicating with a responsive modern React frontend"
      ],
      github: "https://github.com/sadhanasaravanan/burn-ex-ai",
      demo: "#",
      icon: "flame",
      accentColor: "#D946EF"
    }
  ],

  experience: [
    {
      role: "Full Stack Development Intern",
      company: "ADHOC SOFTWARES",
      duration: "15 Days Intensive Internship",
      type: "Internship",
      location: "Coimbatore / Remote",
      technologies: ["Python", "Django", "HTML", "CSS", "SQLite", "VS Code"],
      description: "Completed an intensive hands-on software development internship focused on building full-stack web applications and backend architectures.",
      highlights: [
        "Engineered secure user authentication workflows including user registration, login validation, and password session handling in Django.",
        "Contributed to the architecture and backend endpoints of a comprehensive Student Management Portal.",
        "Designed clean, responsive web views using semantic HTML5 and CSS3, integrating them seamlessly with Django template tags.",
        "Leveraged SQLite for schema modeling, relational queries, and CRUD operations under industry mentor guidance."
      ]
    }
  ],

  achievements: {
    hackathons: [
      {
        title: "TNWISE 2026",
        category: "State-Level Innovation Hackathon",
        description: "Participated and showcased innovative technical solutions addressing statewide challenges with structured prototypes.",
        tag: "Hackathon",
        icon: "award"
      },
      {
        title: "Oblivion'25",
        category: "National Level Tech Hackathon",
        description: "Engaged in high-intensity 24-hour rapid prototyping, collaborating on innovative software problem statements.",
        tag: "Hackathon",
        icon: "zap"
      },
      {
        title: "NASA Space Apps Challenge",
        category: "Global Hackathon",
        description: "Collaborated on open-source space and Earth science data challenges presented by NASA, developing data-driven concepts.",
        tag: "Global Hackathon",
        icon: "globe"
      },
      {
        title: "HackNext'25",
        category: "Next-Gen Developer Hackathon",
        description: "Built working proof-of-concept applications integrating modern web frameworks and problem-solving methodologies.",
        tag: "Hackathon",
        icon: "code"
      }
    ],
    leadership: [
      {
        title: "Executive Member — Student Leadership",
        organization: "SNS College of Technology",
        description: "Active student executive coordinating technical initiatives, fostering peer collaboration, and assisting departmental activities.",
        icon: "users"
      },
      {
        title: "AI Bootcamps & Workshops Conductor",
        organization: "Campus Tech Community",
        description: "Organized and led introductory AI bootcamps and hands-on tool sessions for fellow engineering students.",
        icon: "monitor"
      }
    ]
  },

  services: [
    {
      id: "web-dev",
      title: "Website Development",
      icon: "globe",
      description: "Clean, modern, and mobile-friendly websites built with semantic HTML, modern CSS, and vanilla JS or lightweight frameworks.",
      deliverables: ["Responsive across all devices", "Fast loading & SEO-friendly", "Cross-browser compatibility"]
    },
    {
      id: "django-backend",
      title: "Python / Django Development",
      icon: "server",
      description: "Robust backend logic, RESTful endpoints, database integration, and role-based authentication systems for web apps.",
      deliverables: ["Custom Django models & views", "Authentication & permissions", "SQLite / MongoDB integration"]
    },
    {
      id: "portfolios",
      title: "Personal & Portfolio Websites",
      icon: "layout",
      description: "Bespoke developer and professional portfolios tailored to highlight your projects, skills, and personal brand.",
      deliverables: ["Tailored visual identity", "Interactive project modals", "Contact form & resume integration"]
    },
    {
      id: "ui-presentation",
      title: "Presentation & UI Design",
      icon: "pen-tool",
      description: "Polished Canva slide decks, pitch presentations, and clean user interface mockups for academic or business ideas.",
      deliverables: ["High-impact pitch decks", "Clean UI wireframes & mockups", "Professional branding assets"]
    },
    {
      id: "ai-solutions",
      title: "AI-Assisted Solutions",
      icon: "cpu",
      description: "Practical integrations of AI tools, custom prompt workflows, and computer vision proof-of-concepts.",
      deliverables: ["Prompt engineering templates", "MediaPipe / OpenCV scripts", "AI workflow automation"]
    },
    {
      id: "management-portals",
      title: "Student & Business Portals",
      icon: "layers",
      description: "Structured record-keeping dashboards, attendance systems, and CRUD portals with multi-level role access.",
      deliverables: ["Role-based dashboards", "Data entry & export tables", "Admin control panels"]
    }
  ]
};

if (typeof window !== 'undefined') {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}

export { PORTFOLIO_DATA };
