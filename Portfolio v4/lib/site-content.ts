export const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Capabilities", href: "#skills", id: "skills" },
  { label: "Philosophy", href: "#about", id: "about" },
  { label: "Credentials", href: "#certifications", id: "certifications" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const SOCIALS = [
  { label: "GitHub", href: "https://github.com/PrashantOmBairagi" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prashant-bairagi-kmlpr/",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/prashantbairagi2018/",
  },
] as const;

export const HERO = {
  headline: {
    lead: "I build backends",
    middle: "that don't go down",
    tail: "on a",
    highlight: "Friday night",
  },
  description:
    "Java & Spring Boot developer. I containerize things, put them behind Nginx, and make sure they stay up. Currently studying at JEC Jabalpur while running production services on AWS.",
  primaryCta: {
    label: "See what I've shipped",
    shortLabel: "View projects",
    href: "#projects",
  },
  secondaryCta: {
    label: "Download Resume",
    href: "/assets/resume.pdf",
    fileName: "Prashant_Bairagi_Resume.pdf",
  },
} as const;

export const TECH_STACK = [
  { name: "Java", icon: "/assets/tech/java.svg" },
  { name: "Spring Boot", icon: "/assets/tech/spring.svg" },
  { name: "MySQL", icon: "/assets/tech/mysql.svg" },
  { name: "PostgreSQL", icon: "/assets/tech/postgresql.svg" },
  { name: "Docker", icon: "/assets/tech/docker.svg" },
  { name: "AWS", icon: "/assets/tech/aws.svg" },
] as const;

export const FEATURED_PROJECT = {
  index: "01",
  status: "Live in production",
  title: "Kharcha Pani",
  subtitle: "Personal finance for modern India",
  description:
    "A Spring Boot backend powering a live Android finance app. Multi-tenant data isolation, month-wise budgets, stateless JWT auth, and a Docker container on AWS EC2 behind Nginx. It works, and people actually use it.",
  metrics: [
    { label: "Active users", value: "40+" },
    { label: "REST endpoints", value: "12+" },
    { label: "Hosting", value: "AWS EC2" },
  ],
  stack: [
    "Java 17",
    "Spring Boot",
    "Spring Security",
    "Spring Data JPA",
    "MySQL",
    "Docker",
    "AWS EC2",
    "Nginx",
    "Swagger UI",
  ],
  primaryLink: {
    label: "Visit kharchapani.live",
    href: "https://www.kharchapani.live",
  },
  sourceLink: {
    label: "Source",
    href: "https://github.com/PrashantOmBairagi/kharcha-pani",
  },
  image: {
    src: "/assets/projects/kharcha-pani-logo.jpg",
    alt: "Kharcha Pani app logo",
  },
} as const;

export const PROJECTS = [
  {
    index: "02",
    status: "Live utility",
    title: "Portfolio Contact API",
    subtitle: "Backend for this portfolio's contact form",
    description:
      "A Spring Boot service that validates inputs and sends submissions as email through Spring Mail. The JPA persistence layer is kept in source for on-demand re-enablement.",
    metrics: [
      { label: "Delivery", value: "Spring SMTP" },
      { label: "Health", value: "/actuator" },
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring Mail",
      "PostgreSQL",
      "Spring Data JPA",
      "Docker",
    ],
    primaryLink: {
      label: "Health endpoint",
      href: "https://43.204.7.243/contact-api/health-check",
    },
    sourceLink: {
      label: "GitHub",
      href: "https://github.com/PrashantOmBairagi/portfolio-backend-api",
    },
    image: {
      src: "/assets/projects/contact-api.png",
      alt: "Architecture diagram for the Portfolio Contact API",
    },
  },
  {
    index: "03",
    status: "1+ year daily use",
    title: "Smart Central Locking",
    subtitle: "Custom embedded access control",
    description:
      "An ATmega328-based RF transceiver system built from scratch. It unlocks a personal vehicle wirelessly using 433 MHz signals and has been running daily for over a year.",
    metrics: [
      { label: "Uptime", value: "365+ days" },
      { label: "Frequency", value: "433 MHz" },
    ],
    stack: [
      "ATmega328",
      "Embedded C++",
      "RF 433 MHz",
      "Relay Logic",
      "Circuit Design",
    ],
    primaryLink: {
      label: "GitHub",
      href: "https://github.com/PrashantOmBairagi/Smart-Central-Locking-System",
    },
    sourceLink: null,
    image: {
      src: "/assets/projects/central-locking-schematic.png",
      alt: "Circuit schematic for the Smart Central Locking system",
    },
  },
] as const;

export const CAPABILITIES = [
  {
    index: "01",
    title: "Java & Spring",
    subtitle: "Backend & microservices",
    description:
      "Stateless REST APIs with Spring Boot 3, JWT security filters, transactional boundaries, and DTO validation. This is where I spend most of my time.",
    tags: [
      "Java 17",
      "Spring Boot 3",
      "Spring Security",
      "Stateless JWT",
      "Spring Data JPA",
      "Hibernate",
      "REST API Design",
      "DTO Validation",
      "Maven",
    ],
  },
  {
    index: "02",
    title: "Databases",
    subtitle: "Data modeling & integrity",
    description:
      "Normalized schemas in 3NF across MySQL and PostgreSQL. Foreign key cascades, indexed queries, per-user isolation. I actually enjoy writing SQL.",
    tags: [
      "MySQL 8+",
      "PostgreSQL",
      "3NF Schema Design",
      "JPA Mapping",
      "Query Optimization",
      "Transactions",
      "Data Isolation",
    ],
  },
  {
    index: "03",
    title: "Cloud & DevOps",
    subtitle: "Deployment & infrastructure",
    description:
      "Docker multi-stage builds deployed to AWS EC2. Nginx reverse proxy with SSL, Linux daemons, security groups, and health checks — the unglamorous stuff that keeps things running.",
    tags: [
      "Docker",
      "AWS EC2",
      "Nginx",
      "Linux / Bash",
      "Security Groups",
      "Vercel",
      "Postman",
      "Swagger / OpenAPI",
    ],
  },
  {
    index: "04",
    title: "Problem Solving & Hardware",
    subtitle: "Algorithms + embedded systems",
    description:
      "200+ LeetCode problems. ATmega328 firmware in C++. I understand things from transistor-level signals to JVM garbage collection. Breadth matters.",
    tags: [
      "200+ LeetCode",
      "Data Structures",
      "OOP Design",
      "C++ Firmware",
      "ATmega328",
      "RF 433 MHz",
      "Relay Drivers",
      "Circuit Design",
    ],
  },
] as const;

export const CAPABILITY_TRACE = [
  {
    index: "01",
    name: "AWS EC2",
    note: "Docker host · security groups",
  },
  {
    index: "02",
    name: "Nginx",
    note: "TLS termination · reverse proxy",
  },
  {
    index: "03",
    name: "Spring Boot",
    note: "Stateless API · JWT filter",
  },
  {
    index: "04",
    name: "MySQL",
    note: "Per-user data isolation",
  },
] as const;

export const PHILOSOPHY = {
  title: "Hardware brain, server-side heart.",
  paragraphs: [
    "I came into software through hardware. My degree is in Electronics & Telecommunication, which means I spent my first year learning about signal propagation, clock cycles, and circuit design before I ever wrote a line of Java. That foundation stuck.",
    "I think about software the way an electrical engineer thinks about a circuit: what happens when this thing is under load? Where does the current leak? What fails first? That instinct drives how I build backends — every API endpoint is a load-bearing connection, every database query is a signal path, and every security filter is a fuse.",
    "Most of my projects stay deployed. Kharcha Pani is a containerized Spring Boot service on AWS EC2 handling daily expenses for 40+ real Android clients. I built it, deployed it, and now I maintain it. Build, ship, learn, repeat.",
  ],
  facts: [
    { label: "Based in", value: "Jabalpur, MP, India" },
    {
      label: "Studying",
      value: "B.Tech E&TC, JEC (2023–2027)",
    },
    { label: "Currently maintaining", value: "Kharcha Pani" },
    { label: "Practice", value: "200+ LeetCode problems" },
  ],
  quote: {
    sanskrit:
      "उद्यमः साहसं धैर्यं बुद्धिः शक्तिः पराक्रमः । षडेते यत्र वर्तन्ते तत्र देवः सहायकः ॥",
    translation: "Effort, courage, patience, intellect, strength, and valor.",
  },
} as const;

export const CREDENTIALS = [
  {
    title: "Database Management Systems",
    issuer: "NPTEL (IIT)",
    standing: "Elite · 2026",
    description:
      "Relational algebra, normal forms through BCNF, SQL optimization, B+ trees, and ACID transaction concurrency control.",
    tags: ["SQL", "Normalization", "Concurrency Control"],
    image: {
      src: "/assets/credentials/dbms.jpg",
      alt: "NPTEL Database Management Systems certificate",
    },
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training & Certification",
    standing: "Verified · 2026",
    description:
      "Core AWS architecture, EC2 compute models, IAM policies, VPC security groups, S3, and cloud billing concepts.",
    tags: ["AWS EC2", "IAM", "VPC Networking"],
    image: {
      src: "/assets/credentials/aws-cloud-practitioner.jpg",
      alt: "AWS Cloud Practitioner Essentials certificate",
    },
  },
  {
    title: "Fabrication Techniques for MEMS-Based Sensors",
    issuer: "NPTEL (IIT)",
    standing: "Elite · 2025",
    description:
      "Micro-electromechanical systems, silicon micromachining, photolithography, cleanroom fabrication, and transducer physics.",
    tags: ["MEMS", "Microfabrication", "Sensor Physics"],
    image: {
      src: "/assets/credentials/mems.jpg",
      alt: "NPTEL MEMS fabrication certificate",
    },
  },
  {
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL (IIT)",
    standing: "Certified · 2024",
    description:
      "Algorithmic thinking, recursion, data structures, dynamic programming paradigms, and computational problem solving.",
    tags: ["Python", "Algorithms", "Data Structures"],
    image: {
      src: "/assets/credentials/python.jpg",
      alt: "NPTEL Joy of Computing Using Python certificate",
    },
  },
  {
    title: "Advanced AIML Training",
    issuer: "Nokia",
    standing: "Industrial training",
    description:
      "Machine learning pipelines, predictive modeling, statistical validation, and telecommunications data analytics.",
    tags: ["Machine Learning", "Data Analytics", "Telecom"],
    image: {
      src: "/assets/credentials/nokia-aiml.jpg",
      alt: "Nokia Advanced AIML Training certificate",
    },
  },
  {
    title: "Remote Sensing & GIS for Environmental Studies",
    issuer: "ISRO / IIRS",
    standing: "Technical course",
    description:
      "Satellite telemetry, multispectral data analysis, spatial coordinate mapping, and digital image processing.",
    tags: ["Satellite Telemetry", "Spatial Analysis", "Image Processing"],
    image: {
      src: "/assets/credentials/remote-sensing.png",
      alt: "ISRO IIRS Remote Sensing and GIS certificate",
    },
  },
] as const;

export const CONTACT = {
  heading: "Open for backend roles & internships.",
  note: "I reply to every message. Email is the fastest way to reach me.",
  email: "hello.prashantbairagi@gmail.com",
  phone: "+91-9981100383",
  phoneHref: "+919981100383",
  location: "Jabalpur, Madhya Pradesh, India",
  timezone: "IST (UTC+5:30)",
  availability: "Available",
  resume: {
    href: "/assets/resume.pdf",
    fileName: "Prashant_Bairagi_Resume.pdf",
  },
} as const;
