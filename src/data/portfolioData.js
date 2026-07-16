export const personalInfo = {
  name: "SABARI NATHAN M ",
  titles: ["Data Engineer", "React Developer", "SQL", "Python","Data Modeling"],
  email: "sabarinathanem@gmail.com", // Realistic email
  phone: "+91 90255 87446",
  address: "Chennai, Tamil Nadu, India",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  instagram: "https://instagram.com",
  resumeUrl: "#", // Handled by resume download trigger
  bio: "I am a forward-thinking B.Tech Information Technology student at St. Peter's College of Engineering and Technology (2023–2027) with a strong passion for Data Engineering and data-driven solutions. I enjoy designing efficient data pipelines, managing large-scale datasets, and transforming raw data into meaningful insights. Skilled in modern technologies and problem-solving, I strive to build scalable, reliable, and high-performance data systems that empower smarter decision-making and create real-world impact.",
  education: {
    degree: "B.Tech Information Technology",
    institution: "St Peter's College of Engineering and Technology",
    duration: "2023 - 2027",
    gpa: "7.5 CGPA"
  },
  highlights: [
    { title: "Fast Learner", desc: "Able to grasp new frameworks, paradigms, and languages in days." },
    { title: "Creative", desc: "Crafting beautiful UI elements and intuitive navigation flows." },
    { title: "Problem Solver", desc: "Equipped to tackle structural algorithmic challenges and API blockages." },
    { title: "Team Player", desc: "Collaborate seamlessly across designer, backend, and product roles." },
    { title: "Leadership", desc: "Guiding group development sprints and heading tech symposium events." }
  ],
  stats: {
    projects: 15,
    technologies: 18,
    clients: 6,
    experienceMonths: 12
  }
};

export const skillsData = [
  {
    category: "Frontend",
    skills: [
      { name: "React", percent: 92 },
      { name: "HTML", percent: 95 },
      { name: "CSS", percent: 90 },
      { name: "JavaScript", percent: 92 },
      { name: "TypeScript", percent: 85 },
      { name: "Tailwind CSS", percent: 95 }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "FastAPI", percent: 90 },
      { name: "Python", percent: 92 },
      { name: "Node.js", percent: 80 },
      { name: "Express", percent: 82 }
    ]
  },
  {
    category: "Database",
    skills: [
      { name: "MongoDB", percent: 88 },
      { name: "MySQL", percent: 85 }
    ]
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", percent: 90 },
      { name: "GitHub", percent: 92 },
      { name: "VS Code", percent: 95 },
      { name: "Render", percent: 80 },
      { name: "Postman", percent: 88 }
    ]
  }
];

export const experienceData = [
  {
    role: "Data Engineer",
    company: "Teamacy",
    duration: "2025 - Present",
    desc: "Spearheaded web application features, integrating interactive React frontends with highly performant FastAPI endpoints. Optimized database queries in MongoDB and redesigned user collaboration dashboards.",
    highlights: ["Improved loading speeds by 40%", "Designed complex database aggregates", "Coordinated team git workflows"]
  },
  {
    role: "Frontend Developer",
    company: "Freelance",
    duration: "2024 - 2025",
    desc: "Developed responsive, premium static and dynamic landing pages and client dashboards. Leveraged Tailwind CSS, Framer Motion, and React to deliver outstanding layouts on tight schedules.",
    highlights: ["Delivered 5+ production-grade client apps", "Enforced strict SEO and core web vitals goals", "Maintained 100% positive client feedback"]
  },
  {
    role: "Website Developer",
    company: "Personal Projects & Sprints",
    duration: "2023 - Present",
    desc: "Built numerous utility sites, portals, and mock administrative consoles to refine full-stack integration and design patterns. Experimented heavily with WebGL, Framer Motion, and modern state architectures.",
    highlights: ["Created full student portals", "Implemented secure JWT authentication flows", "Automated system deployment scripts"]
  }
];

export const projectsData = [
  {
    id: "student-result-portal",
    title: "Student Result Portal",
    description: "A secure, robust administrative portal allowing teachers to submit, edit, and publish grades, and enabling students to instantly query results with full GPA analytics.",
    longDescription: "This portal is a complete academic utility designed to replace slow spreadsheets. Built with a responsive React frontend, it connects to a FastAPI gateway which serves secure, JWT-authenticated API endpoints. The database layer uses MongoDB with optimized aggregate pipelines to calculate dynamic student ranking, subject performance statistics, and class average charts.",
    tech: ["React", "FastAPI", "MongoDB", "Tailwind CSS", "Recharts"],
    category: "Full Stack",
    github: "https://github.com",
    demo: "https://github.com",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "teamacy-website",
    title: "Teamacy Website",
    description: "An elegant, interactive company homepage for Teamacy, demonstrating full services, dynamic portfolio highlights, and lead capturing contact integrations.",
    longDescription: "The Teamacy website serves as the digital front-door of the company. It utilizes high-end glassmorphism elements, Framer Motion viewport triggers, and interactive elements. It connects to a lightweight backend to securely log, check, and store contact queries, ensuring swift lead response notifications.",
    tech: ["React", "FastAPI", "Tailwind CSS", "Framer Motion"],
    category: "Full Stack",
    github: "https://github.com",
    demo: "https://github.com",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "moshika-catering",
    title: "Moshika Catering Website",
    description: "A premium catering and booking platform with dynamic menu filters, price estimation tools, and event booking request systems.",
    longDescription: "Created to modernize catering services, Moshika Catering Website allows users to browse menus categorized by cuisine, customize meal plans with an interactive pricing calculator, and submit event requests. Node.js backend processes bookings and triggers email receipts using a template pipeline.",
    tech: ["React", "Node.js", "Express", "Tailwind CSS", "Nodemailer"],
    category: "Full Stack",
    github: "https://github.com",
    demo: "https://github.com",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description: "A state-of-the-art interactive developer portfolio featuring particles, 3D orbits, custom audio, command palette, and smooth custom cursor states.",
    longDescription: "This very website represents my ongoing search for design brilliance. Built on React 19 and Vite, it utilizes Framer Motion to stage seamless entry and scroll triggers, canvas layers for responsive background particles, and a customized command palette (`Ctrl+K`) to maximize desktop user utility.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Three.js", "Lucide"],
    category: "Frontend",
    github: "https://github.com",
    demo: "https://github.com",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "nks-website",
    title: "NKS Website",
    description: "A beautiful, content-driven frontend display outlining construction and product catalogs with filterable media grids and detailed brochures.",
    longDescription: "The NKS Website was built using pure frontend technologies, styled with Tailind CSS for immediate loading speed. Featuring advanced image lightbox drawers, responsive gallery grids, and optimized mobile interfaces to ensure non-technical field operators can easily search product inventories.",
    tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    category: "Frontend",
    github: "https://github.com",
    demo: "https://github.com",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop"
  }
];

export const servicesData = [
  {
    title: "Website Development",
    desc: "Stunning, high-end websites styled with custom, responsive CSS and modern grid systems.",
    icon: "Globe"
  },
  {
    title: "Web Applications",
    desc: "Single Page Applications (SPAs) built with React, maintaining interactive global states.",
    icon: "Cpu"
  },
  {
    title: "Portfolio Websites",
    desc: "Luxury portfolios featuring bespoke cursor animations, custom audio toggles, and Awwwards styling.",
    icon: "Layout"
  },
  {
    title: "Admin Dashboards",
    desc: "Control consoles with rich visualization panels, metrics, tables, and secure management states.",
    icon: "Trello"
  },
  {
    title: "API Development",
    desc: "Blazing fast FastAPI and Node REST endpoints with full schemas, docs, and authentication.",
    icon: "Layers"
  },
  {
    title: "Responsive Design",
    desc: "Pixel-perfect mobile-first configurations making websites look stunning on 4K down to small phones.",
    icon: "Smartphone"
  },
  {
    title: "UI Design",
    desc: "Glassmorphism layouts, consistent padding/margins, balanced typography, and cohesive colors.",
    icon: "Figma"
  },
  {
    title: "Deployment",
    desc: "Continuous integration setups via GitHub Actions and production servers like Render and Vercel.",
    icon: "UploadCloud"
  }
];

export const certificatesData = [
  {
    title: "Full Stack Web Development",
    issuer: "Coursera / Meta",
    date: "2024",
    link: "#",
    image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Python Web Frameworks & FastAPI",
    issuer: "Udemy Professional",
    date: "2024",
    link: "#",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?q=80&w=600&auto=format&fit=crop"
  },
  {
    title: "Responsive Web UI/UX Specialization",
    issuer: "FreeCodeCamp",
    date: "2023",
    link: "#",
    image: "https://images.unsplash.com/photo-1496307653780-3aee7d846c7c?q=80&w=600&auto=format&fit=crop"
  }
];

export const testimonialsData = [
  {
    name: "Aravind Kumar",
    role: "Founder, Teamacy",
    text: "SABARI NATHAN M brought our vision for Teamacy to life. His execution in linking React with FastAPI was seamless, and the frontend aesthetics exceeded our high expectations.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Sarah Jenkins",
    role: "Client, Catering Platform",
    text: "Working with SABARI NATHAN M on the Moshika Catering Website was a breeze. He is a phenomenal problem solver, responsive, and completed the job ahead of schedule.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Dr. R. Elangovan",
    role: "Professor & Tech Lead, SPLCET",
    text: "SABARI NATHAN M stands out as an outstanding IT student. His leadership in symposium builds and deep technical grasp of modern architectures are exceptional for his academic year.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
  }
];

export const githubStats = {
  username: "SABARI NATHAN M-p",
  totalContributions: 1245,
  stars: 48,
  repositories: [
    { name: "student-result-portal", desc: "FastAPI + React + MongoDB grade book", stars: 12, forks: 4, language: "Python" },
    { name: "teamacy-dashboard", desc: "Corporate collaborative user client UI", stars: 15, forks: 2, language: "React" },
    { name: "moshika-catering", desc: "Catering booking system and order pipeline", stars: 8, forks: 1, language: "JavaScript" },
    { name: "fastapi-react-jwt", desc: "Boilerplate for JWT secure applications", stars: 22, forks: 9, language: "Python" }
  ]
};
