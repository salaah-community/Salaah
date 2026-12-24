// Structured Career Track data for Salaah - The Mentor Community
// Every organization includes verified official URLs, authentic domain logos with clean fallback support,
// humanized guidance, and explicit notes where criteria vary by role or official notification.

export const LAST_VERIFIED_DATE = "December 2026";

export const CATEGORIES = [
  {
    id: "companies",
    label: "Companies",
    tagline:
      "Explore global product leaders and IT services powerhouses—understand their engineering roles, core skills, and how their hiring rounds work.",
    sectionLabels: {
      opportunities: "Engineering & Product Roles",
      eligibility: "General Eligibility & Academic Criteria",
      process: "Typical Hiring Process",
      links: "Official Career & Student Portals",
    },
  },
  {
    id: "defence",
    label: "Defence",
    tagline:
      "Serve the nation through premier R&D labs, aerospace and defence PSUs, and the Indian Armed Forces—discover technical and non-technical entry routes.",
    sectionLabels: {
      opportunities: "Technical & Officer Career Paths",
      eligibility: "Official Eligibility & Exam Requirements",
      process: "Selection & Examination Stages",
      links: "Official Recruitment & Careers Portals",
    },
  },
  {
    id: "culture",
    label: "Culture",
    tagline:
      "Build a meaningful career preserving and promoting India's heritage, performing arts, literature, and global cultural diplomacy.",
    sectionLabels: {
      opportunities: "Cultural Careers, Fellowships & Programs",
      eligibility: "Academic & Artistic Eligibility",
      process: "Selection, Audition & Fellowship Process",
      links: "Official Institutional & Fellowship Portals",
    },
  },
  {
    id: "hr",
    label: "HR",
    tagline:
      "Step into people strategy, talent acquisition, workforce analytics, and organizational consulting with leading advisory and staffing firms.",
    sectionLabels: {
      opportunities: "HR, Talent & People Consulting Paths",
      eligibility: "Qualifications & Experience Expectations",
      process: "Recruitment & Assessment Rounds",
      links: "Official Careers & Campus Portals",
    },
  },
  {
    id: "startup",
    label: "Startup",
    tagline:
      "Move fast, ship real products, and grow alongside India's most impactful fintech, quick-commerce, consumer, and SaaS startups.",
    sectionLabels: {
      opportunities: "Product, Engineering & Growth Roles",
      eligibility: "What Startups Look For",
      process: "Hiring Rounds & Startup Culture",
      links: "Official Careers & Internship Portals",
    },
  },
];

const favicon = (domain) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

export const ORGANIZATIONS = [
  // =========================================================================
  // 1. COMPANIES (10)
  // =========================================================================
  {
    slug: "google",
    name: "Google",
    category: "companies",
    industry: "Search, Cloud, AI & Consumer Tech",
    headquarters: "Mountain View, California, USA (Major India hubs: Bengaluru, Hyderabad, Gurugram)",
    website: "https://about.google/",
    logo: favicon("google.com"),
    accentColor: "#4285F4",
    shortDescription:
      "Global technology leader building Search, Android, Cloud, and Gemini AI—known for high-bar algorithmic problem solving and scale.",
    overview:
      "Google builds products used by billions of people every day, from Search and YouTube to Google Cloud and TensorFlow. For students and early-career engineers in India, Google offers structured internships (like STEP and SWE Intern) and full-time roles across Bengaluru, Hyderabad, Gurugram, and Pune. What stands out most in Google's culture is how much they value clean thinking, edge-case awareness, and collaborative communication over memorizing tricks.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Strong emphasis on code readability, design docs, open engineering culture, and large-scale distributed systems.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Design, build, and maintain scalable backend services, distributed systems, or user-facing applications.",
        technicalSkills: ["Data Structures & Algorithms", "System Design", "Object-Oriented Design", "Unit & Integration Testing"],
        languagesAndTools: ["C++", "Java", "Python", "Go", "Git", "Linux"],
        concepts: ["Time & Space Complexity", "Graphs & Dynamic Programming", "Concurrency", "Distributed Caching"],
        preparationTopics: [
          "Trees, graphs, shortest paths, and dynamic programming",
          "Clean, bug-free coding without relying on IDE autocomplete",
          "Explaining trade-offs clearly while thinking aloud",
        ],
      },
      {
        title: "Frontend Developer",
        summary:
          "Craft fast, accessible web experiences for Google Workspace, Search, Ads, and Cloud consoles.",
        technicalSkills: ["Semantic HTML", "Modern CSS", "DOM & Browser Internals", "Web Performance (CWV)", "Accessibility (a11y)"],
        languagesAndTools: ["TypeScript", "JavaScript", "Angular / React", "Chrome DevTools"],
        concepts: ["Event Loop", "Rendering Pipeline", "State Management", "Security (XSS/CSRF)"],
        preparationTopics: [
          "Vanilla JavaScript fundamentals (closures, promises, async/await)",
          "Accessible UI patterns and keyboard navigation",
          "Frontend system design (state, caching, virtualization)",
        ],
      },
      {
        title: "AI/ML Engineer",
        summary:
          "Research and productionize machine learning models for ranking, vision, speech, and generative AI.",
        technicalSkills: ["Machine Learning", "Deep Learning", "Data Pipelines", "Model Evaluation"],
        languagesAndTools: ["Python", "TensorFlow", "JAX", "PyTorch", "SQL"],
        concepts: ["Linear Algebra & Probability", "Gradient Descent", "Transformers", "Bias-Variance Trade-off"],
        preparationTopics: [
          "Implementing core ML algorithms from scratch",
          "DSA fundamentals alongside ML system design",
          "Feature engineering and debugging overfitting/underfitting",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Pursuing or completed B.E./B.Tech, M.Tech, MCA, or PhD in Computer Science or related technical fields (role-dependent).",
      eligibleBranches: "CS, IT, ECE, EE, Mathematics & Computing, or equivalent practical coding experience.",
      experience: "Internships: penultimate/final-year students. New Grad SWE: 0–1 year. Experienced roles vary by level.",
      note: "Specific CGPA cutoffs are not publicly fixed globally; check individual job postings on Google Careers.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Google's technical hiring process focuses on coding, problem solving, and 'Googleyness' (collaboration & adaptability).",
      rounds: [
        {
          name: "Resume Screen & Online Assessment (for campus/intern roles)",
          detail: "Coding problems testing data structures and algorithms on an online platform.",
        },
        {
          name: "Technical Phone / Virtual Interviews (1–2 rounds)",
          detail: "45-minute live coding sessions on a shared editor focusing on DSA and edge cases.",
        },
        {
          name: "Onsite / Virtual Loop (3–4 rounds)",
          detail: "Deep-dive DSA rounds, System Design (for experienced roles), and a Googleyness & Leadership behavioral round.",
        },
        {
          name: "Hiring Committee & Team Matching",
          detail: "Independent review of interview feedback followed by matching with a specific product team.",
        },
      ],
    },
    links: [
      { label: "Google Careers", url: "https://www.google.com/about/careers/applications/", type: "Careers" },
      { label: "Google Students & Internships", url: "https://www.google.com/about/careers/applications/students/", type: "Students" },
      { label: "Google Summer of Code", url: "https://summerofcode.withgoogle.com/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "microsoft",
    name: "Microsoft",
    category: "companies",
    industry: "Cloud Computing, Enterprise Software & AI",
    headquarters: "Redmond, Washington, USA (India Development Centers: Hyderabad, Bengaluru, Noida)",
    website: "https://www.microsoft.com/",
    logo: favicon("microsoft.com"),
    accentColor: "#00A4EF",
    shortDescription:
      "Creator of Azure, Windows, Office 365, and GitHub—a top destination in India for campus internships and full-time SDE roles.",
    overview:
      "Microsoft India Development Center (IDC) is one of Microsoft's largest R&D hubs outside the US, working directly on Azure, Microsoft 365, Copilot, Bing, and Teams. Students often enter through campus placements, Microsoft Engage/mentorship programs, or summer internships. The engineering culture is known for growth mindset, mentorship, and healthy work-life balance.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Growth-mindset culture, strong mentorship for interns, and direct ownership of global cloud and productivity products.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build cloud services on Azure, developer tools, or cross-platform productivity applications.",
        technicalSkills: ["Data Structures & Algorithms", "Object-Oriented Programming", "System Design", "Cloud Fundamentals"],
        languagesAndTools: ["C#", "C++", "Java", "Python", "TypeScript", "Azure"],
        concepts: ["Operating Systems", "DBMS & SQL", "RESTful APIs", "Multithreading"],
        preparationTopics: [
          "Arrays, strings, trees, recursion, and dynamic programming",
          "Low-level design (SOLID principles, design patterns)",
          "CS fundamentals: OS, DBMS, Computer Networks",
        ],
      },
      {
        title: "Data Analyst",
        summary:
          "Turn product telemetry and enterprise usage data into actionable insights for engineering and business teams.",
        technicalSkills: ["SQL Querying", "Data Visualization", "Statistical Analysis", "A/B Testing"],
        languagesAndTools: ["SQL", "Python", "Power BI", "Excel"],
        concepts: ["Hypothesis Testing", "Funnel & Cohort Analysis", "Data Modeling"],
        preparationTopics: [
          "Complex SQL joins, window functions, and aggregations",
          "Building clear dashboards and communicating business impact",
        ],
      },
      {
        title: "Product Manager",
        summary:
          "Define product roadmaps, partner with engineering and design, and ship customer-centric features.",
        technicalSkills: ["Product Sense", "User Research", "Metrics & Prioritization", "Technical Fluency"],
        languagesAndTools: ["Figma", "Azure DevOps", "SQL / Analytics"],
        concepts: ["Product Lifecycle", "North Star Metrics", "Go-to-Market Strategy"],
        preparationTopics: [
          "Product design & improvement case studies",
          "Root-cause analysis for metric drops",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech, M.E./M.Tech, or Dual Degree students in relevant disciplines for campus/intern roles.",
      eligibleBranches: "Typically CS, IT, ECE, EE, and allied branches for campus drives; open to equivalent skills for off-campus.",
      experience: "Internships: 2nd/3rd year (varies by program). Full-time SWE: 0+ years.",
      note: "Exact CGPA requirements depend on campus placement policies or specific job requisitions.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Structured evaluation blending online coding with problem-solving and design discussions.",
      rounds: [
        {
          name: "Online Coding Assessment",
          detail: "Typically 2–3 DSA problems on Codility or HackerRank within 75–90 minutes.",
        },
        {
          name: "Technical Interviews (2–3 rounds)",
          detail: "Live coding on DSA, debugging, OOP/LLD, and discussions on past projects or internships.",
        },
        {
          name: "AA (As Appropriate) / Hiring Manager Round",
          detail: "Final technical + behavioral conversation checking architectural thinking and cultural alignment.",
        },
      ],
    },
    links: [
      { label: "Microsoft Careers", url: "https://careers.microsoft.com/", type: "Careers" },
      { label: "Microsoft Students & Graduates", url: "https://careers.microsoft.com/students/us/en", type: "Students" },
      { label: "Microsoft Learn", url: "https://learn.microsoft.com/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "amazon",
    name: "Amazon",
    category: "companies",
    industry: "E-Commerce, Cloud (AWS) & Digital Services",
    headquarters: "Seattle, Washington, USA (Major India hubs: Bengaluru, Hyderabad, Chennai, Gurugram)",
    website: "https://www.aboutamazon.com/",
    logo: favicon("amazon.com"),
    accentColor: "#FF9900",
    shortDescription:
      "Global e-commerce and AWS cloud leader famous for its 16 Leadership Principles and large-scale distributed systems.",
    overview:
      "Amazon operates one of the largest technology organizations in India across Amazon.in, AWS, Alexa, and Prime Video. Whether you apply as an SDE Intern, SDE-1, or Business Analyst, Amazon places equal weight on technical execution and its 16 Leadership Principles—especially Customer Obsession, Ownership, and Dive Deep.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Written narrative culture (6-pagers instead of slide decks), strong ownership, and customer-obsessed engineering.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build high-throughput microservices, checkout flows, logistics platforms, and AWS cloud infrastructure.",
        technicalSkills: ["Data Structures & Algorithms", "Object-Oriented Design", "Distributed Systems", "API Design"],
        languagesAndTools: ["Java", "C++", "Python", "AWS", "Linux"],
        concepts: ["Trees & Graphs", "Dynamic Programming", "Caching & Sharding", "Fault Tolerance"],
        preparationTopics: [
          "Medium-to-hard LeetCode-style DSA problems with optimal time complexity",
          "Object-oriented design (parking lot, elevator, splitwise-style problems)",
          "STAR-format stories mapped to Amazon Leadership Principles",
        ],
      },
      {
        title: "Business Analyst",
        summary:
          "Analyze marketplace, supply chain, and customer behavior metrics to drive operational decisions.",
        technicalSkills: ["SQL", "Data Storytelling", "Excel Modeling", "Statistical Inference"],
        languagesAndTools: ["SQL", "Python / R", "QuickSight", "Tableau"],
        concepts: ["KPI Trees", "Forecasting", "Variance Analysis"],
        preparationTopics: [
          "Analytical SQL queries and business case studies",
          "Communicating numbers clearly to non-technical stakeholders",
        ],
      },
      {
        title: "AI/ML Engineer",
        summary:
          "Develop recommendation engines, demand forecasting, NLP, and computer vision models at retail scale.",
        technicalSkills: ["Machine Learning", "Deep Learning", "Large-Scale Data Processing"],
        languagesAndTools: ["Python", "PyTorch", "Spark", "AWS SageMaker"],
        concepts: ["Recommender Systems", "NLP", "Time-Series Forecasting"],
        preparationTopics: [
          "ML fundamentals + production deployment trade-offs",
          "DSA coding alongside applied science case studies",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Pursuing or completed B.E./B.Tech, M.Tech, or equivalent degree in CS/related fields (for SDE roles).",
      eligibleBranches: "CS, IT, ECE, EE, or strong programming background demonstrated via projects/assessments.",
      experience: "SDE Intern: penultimate/final year. SDE-1: 0–2 years.",
      note: "Specific eligibility criteria are listed on each Amazon Jobs posting.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Every interview round pairs technical problem solving with behavioral questions rooted in Amazon's Leadership Principles.",
      rounds: [
        {
          name: "Online Assessment (OA)",
          detail: "2 coding questions + debugging or work-style simulation (Leadership Principles).",
        },
        {
          name: "Technical Interviews (2–3 rounds)",
          detail: "Live DSA coding, problem-solving, and deep-dive questions on projects.",
        },
        {
          name: "Bar Raiser Round",
          detail: "An independent senior interviewer evaluates both technical depth and long-term Leadership Principle alignment.",
        },
      ],
    },
    links: [
      { label: "Amazon Jobs", url: "https://www.amazon.jobs/", type: "Careers" },
      { label: "Amazon Student Programs", url: "https://www.amazon.jobs/content/en/career-programs/university", type: "Students" },
      { label: "Amazon WOW (India)", url: "https://amazonwowindia.splashthat.com/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "adobe",
    name: "Adobe",
    category: "companies",
    industry: "Creative Software, Digital Media & Experience Cloud",
    headquarters: "San Jose, California, USA (India hubs: Noida, Bengaluru)",
    website: "https://www.adobe.com/",
    logo: favicon("adobe.com"),
    accentColor: "#FF0000",
    shortDescription:
      "Pioneer of Photoshop, Acrobat, and Firefly AI—renowned for C++/web engineering, design systems, and strong campus hiring in India.",
    overview:
      "Adobe's India campuses in Noida and Bengaluru are major R&D centers contributing to Creative Cloud, Document Cloud, and Adobe Experience Cloud. Adobe is especially well known among Indian engineering students for its campus drives and Adobe India Women-in-Tech / SheCodes initiatives.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Blend of deep systems engineering (C++/graphics) and modern cloud/web experiences, with a people-first culture.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Work on core desktop/cloud applications, PDF rendering engines, or scalable SaaS microservices.",
        technicalSkills: ["Data Structures & Algorithms", "Operating Systems", "Memory Management", "System Design"],
        languagesAndTools: ["C++", "Java", "Python", "TypeScript", "React"],
        concepts: ["Pointers & Memory", "Concurrency", "Graphics/Document Pipelines", "REST APIs"],
        preparationTopics: [
          "Strong C++ or Java fundamentals, including memory & OOP",
          "DSA problems on trees, graphs, strings, and bit manipulation",
        ],
      },
      {
        title: "Frontend Developer",
        summary:
          "Build responsive, high-performance creative web tools and enterprise marketing interfaces.",
        technicalSkills: ["React / Spectrum UI", "WebAssembly Basics", "CSS Architecture", "Performance Optimization"],
        languagesAndTools: ["JavaScript", "TypeScript", "React", "HTML5/CSS3"],
        concepts: ["Browser Rendering", "State Management", "Accessibility"],
        preparationTopics: [
          "JavaScript async patterns and DOM manipulation",
          "Building clean, accessible UI components",
        ],
      },
      {
        title: "UI/UX Designer",
        summary:
          "Design intuitive creative workflows, design systems, and user-tested interfaces across Adobe products.",
        technicalSkills: ["Interaction Design", "Visual Systems", "Prototyping", "Usability Testing"],
        languagesAndTools: ["Figma", "Adobe XD", "Photoshop", "Illustrator"],
        concepts: ["Information Architecture", "Design Tokens", "Accessibility Standards"],
        preparationTopics: [
          "Portfolio storytelling: problem, process, iterations, and measurable outcome",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.Tech/B.E., M.Tech, or Integrated Dual Degree (for engineering campus roles).",
      eligibleBranches: "CS, IT, ECE, EE, and related engineering branches (varies by campus).",
      experience: "Internships: 3rd-year B.Tech / 1st-year M.Tech. Full-time: 0+ years.",
      note: "Specific cutoff criteria are shared during campus recruitment or on individual job listings.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Combines aptitude/CS fundamentals with coding and project-focused technical interviews.",
      rounds: [
        {
          name: "Online Assessment",
          detail: "Aptitude/CS MCQs (OS, DBMS, CN) plus 2–3 coding problems.",
        },
        {
          name: "Technical Rounds (2–3 rounds)",
          detail: "DSA, C++/Java/JS depth, puzzles, and detailed discussion on academic or internship projects.",
        },
        {
          name: "HR / Hiring Manager Round",
          detail: "Career goals, teamwork, and role fit.",
        },
      ],
    },
    links: [
      { label: "Adobe Careers", url: "https://www.adobe.com/careers.html", type: "Careers" },
      { label: "Adobe University & Internships", url: "https://www.adobe.com/careers/university.html", type: "Students" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "nvidia",
    name: "NVIDIA",
    category: "companies",
    industry: "Accelerated Computing, GPUs & AI Hardware/Software",
    headquarters: "Santa Clara, California, USA (India hubs: Pune, Bengaluru, Hyderabad, Gurugram)",
    website: "https://www.nvidia.com/",
    logo: favicon("nvidia.com"),
    accentColor: "#76B900",
    shortDescription:
      "The engine behind modern AI and graphics—offering deep systems, CUDA, compiler, and hardware engineering roles.",
    overview:
      "NVIDIA powers the world's AI infrastructure, autonomous vehicles, and high-performance graphics. Its India engineering centers in Pune, Bengaluru, and Hyderabad work on GPU architecture, CUDA, deep learning frameworks, drivers, and autonomous driving software. If you love low-level systems, C/C++, computer architecture, or AI acceleration, NVIDIA is a dream workplace.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Engineering-led organization with deep technical rigor in hardware-software co-design and parallel computing.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Develop GPU drivers, compilers, CUDA libraries, or systems software for AI and simulation platforms.",
        technicalSkills: ["C/C++ Systems Programming", "Operating Systems", "Computer Architecture", "Parallel Computing"],
        languagesAndTools: ["C", "C++", "Python", "CUDA", "Linux Kernel"],
        concepts: ["Memory Hierarchy & Caching", "Multithreading & Synchronization", "GPU Architecture"],
        preparationTopics: [
          "Pointers, bit manipulation, memory layout, and C++ internals",
          "OS concepts: virtual memory, scheduling, deadlocks, IPC",
        ],
      },
      {
        title: "AI/ML Engineer",
        summary:
          "Optimize deep learning models, inference engines (TensorRT), and training pipelines on GPUs.",
        technicalSkills: ["Deep Learning", "Model Optimization", "Performance Profiling"],
        languagesAndTools: ["Python", "PyTorch", "CUDA", "TensorRT"],
        concepts: ["Quantization & Pruning", "Distributed Training", "Linear Algebra"],
        preparationTopics: [
          "Neural network architectures and GPU memory bottlenecks",
          "Strong Python + C++ coding fundamentals",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech, M.Tech, or PhD in CS, ECE, EE, or related fields.",
      eligibleBranches: "CS, IT, ECE, EE (depending on software vs. hardware/VLSI track).",
      experience: "Internships: 6-month / summer interns. Full-time: 0+ years.",
      note: "Specific eligibility depends on the team (Systems Software, Deep Learning, or Hardware/VLSI).",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Heavy emphasis on C/C++, OS/architecture fundamentals, and domain-specific problem solving.",
      rounds: [
        {
          name: "Online Technical Test (campus/off-campus)",
          detail: "MCQs on C/C++, OS, Computer Architecture, Digital Logic (for HW), plus coding.",
        },
        {
          name: "Technical Interviews (2–4 rounds)",
          detail: "Deep-dive into C/C++, data structures, pointers, OS internals, and domain projects.",
        },
        {
          name: "Managerial / Culture Fit",
          detail: "Alignment with team goals and long-term technical interests.",
        },
      ],
    },
    links: [
      { label: "NVIDIA Careers", url: "https://www.nvidia.com/en-us/about-nvidia/careers/", type: "Careers" },
      { label: "NVIDIA University Recruiting", url: "https://www.nvidia.com/en-us/about-nvidia/careers/university-recruiting/", type: "Students" },
      { label: "NVIDIA Deep Learning Institute", url: "https://www.nvidia.com/en-us/training/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "ibm",
    name: "IBM",
    category: "companies",
    industry: "Hybrid Cloud, Enterprise AI & Consulting",
    headquarters: "Armonk, New York, USA (India hubs: Bengaluru, Hyderabad, Pune, Delhi NCR)",
    website: "https://www.ibm.com/",
    logo: favicon("ibm.com"),
    accentColor: "#0F62FE",
    shortDescription:
      "Century-old enterprise tech giant driving hybrid cloud (Red Hat), watsonx AI, quantum computing, and global consulting.",
    overview:
      "IBM has one of the largest technology workforces in India across IBM Research, IBM Software Labs, and IBM Consulting. Students can explore both pure software/AI engineering roles and client-facing technology consulting.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Strong emphasis on continuous learning (IBM SkillsBuild), enterprise scale, and open-source contributions.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build enterprise cloud platforms, Kubernetes/OpenShift tooling, and backend APIs.",
        technicalSkills: ["Backend Development", "Cloud & Containers", "Databases", "DSA"],
        languagesAndTools: ["Java", "Python", "Go", "Docker", "Kubernetes", "SQL"],
        concepts: ["Microservices", "REST & GraphQL", "CI/CD Pipelines"],
        preparationTopics: [
          "Core Java/Python, OOP, and SQL queries",
          "Basic DSA and cloud-native concepts",
        ],
      },
      {
        title: "Data Analyst",
        summary:
          "Build data pipelines and analytical reports for enterprise clients.",
        technicalSkills: ["SQL", "Data Cleaning", "BI Reporting", "Python"],
        languagesAndTools: ["Python", "SQL", "Tableau", "Excel"],
        concepts: ["ETL Workflows", "Data Warehousing", "Statistical Summaries"],
        preparationTopics: [
          "SQL problem solving and data interpretation case studies",
        ],
      },
      {
        title: "Cybersecurity Analyst",
        summary:
          "Monitor threats, assess vulnerabilities, and secure enterprise cloud infrastructure.",
        technicalSkills: ["Network Security", "SIEM Monitoring", "Vulnerability Assessment"],
        languagesAndTools: ["Linux", "Wireshark", "Python", "QRadar"],
        concepts: ["OWASP Top 10", "IAM", "Incident Response"],
        preparationTopics: [
          "Networking fundamentals (TCP/IP, DNS, HTTP/TLS) and common attack vectors",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech, M.Tech, MCA, or relevant graduate degrees depending on role.",
      eligibleBranches: "CS, IT, ECE, EE, and other STEM branches for entry-level tech tracks.",
      experience: "Entry-level & internships: 0–1 year.",
      note: "Check specific IBM India job requisitions for exact academic percentage/CGPA rules.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Typically includes cognitive/coding assessments followed by technical and HR interviews.",
      rounds: [
        {
          name: "Coding & Cognitive Assessment",
          detail: "Coding challenge (1–2 problems) plus English communication / cognitive ability.",
        },
        {
          name: "Technical Interview",
          detail: "Fundamentals of programming, DBMS, projects, and problem-solving.",
        },
        {
          name: "HR / Behavioral Interview",
          detail: "Communication, adaptability, and career motivation.",
        },
      ],
    },
    links: [
      { label: "IBM Careers", url: "https://www.ibm.com/careers", type: "Careers" },
      { label: "IBM Entry Level & Internships", url: "https://www.ibm.com/careers/entry-level", type: "Students" },
      { label: "IBM SkillsBuild", url: "https://skillsbuild.org/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "tcs",
    name: "TCS",
    category: "companies",
    industry: "IT Services, Consulting & Enterprise Solutions",
    headquarters: "Mumbai, Maharashtra, India",
    website: "https://www.tcs.com/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8BUr0dDoQXMOPPTAb57SdLStkJA1lihlMpgyMmA1Wyg&s=10",
    accentColor: "#0066B2",
    shortDescription:
      "India's largest IT services firm, offering structured fresher tracks (Ninja, Digital, Prime) via TCS NQT and CodeVita.",
    overview:
      "Tata Consultancy Services (TCS) is part of the Tata Group and one of the largest employers of engineering graduates in India. Through the TCS National Qualifier Test (NQT) and global coding contest CodeVita, students can qualify for Ninja, Digital, or Prime roles across software development, cloud, and enterprise consulting.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Structured onboarding (TCS Xplore), high job stability, and exposure to global Fortune 500 client projects.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Develop, test, and maintain enterprise applications across banking, retail, healthcare, and telecom.",
        technicalSkills: ["Core Programming", "DBMS", "Web Development", "SDLC"],
        languagesAndTools: ["Java", "Python", "C++", "SQL", "Spring Boot / React"],
        concepts: ["OOP", "Normalization & Joins", "OS & Networking Basics"],
        preparationTopics: [
          "TCS NQT aptitude (numerical, verbal, reasoning) + 2 coding problems",
          "Strong command of one language (Java/Python/C++) and project explanation",
        ],
      },
      {
        title: "Business Analyst",
        summary:
          "Bridge client business requirements and engineering delivery teams.",
        technicalSkills: ["Requirement Gathering", "Process Mapping", "SQL", "Documentation"],
        languagesAndTools: ["Excel", "SQL", "Jira", "Power BI"],
        concepts: ["Agile / Scrum", "UAT", "Stakeholder Communication"],
        preparationTopics: [
          "Analytical reasoning, SQL basics, and structured communication",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech, M.E./M.Tech, MCA, M.Sc (CS/IT) from recognized universities.",
      eligibleBranches: "All engineering branches are generally eligible for TCS NQT (confirm current year's NQT brochure).",
      experience: "Freshers (0–2 years) for NQT/Prime/Digital tracks.",
      note: "TCS typically specifies minimum 60% or 6.0 CGPA across 10th, 12th, and graduation, with limited education gap and no active backlogs; always verify the official NQT notification.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "National Qualifier Test (NQT) or CodeVita followed by Technical, Managerial, and HR rounds.",
      rounds: [
        {
          name: "TCS NQT (Foundation + Advanced)",
          detail: "Aptitude (Numerical, Verbal, Reasoning) and Advanced Coding (1 easy + 1 medium/hard).",
        },
        {
          name: "Technical Interview",
          detail: "OOP, DBMS, SQL, your resume projects, and live coding or pseudocode.",
        },
        {
          name: "Managerial & HR Interview",
          detail: "Situational questions, willingness to relocate/learn, and Tata values.",
        },
      ],
    },
    links: [
      { label: "TCS Careers", url: "https://www.tcs.com/careers", type: "Careers" },
      { label: "TCS NextStep / India Freshers", url: "https://www.tcs.com/careers/india", type: "Recruitment" },
      { label: "TCS CodeVita", url: "https://codevita.tcsapps.com/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "infosys",
    name: "Infosys",
    category: "companies",
    industry: "Digital Services & Consulting",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://www.infosys.com/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkMlvkx3Aeg48rDYCxzaVxuDAEsHmb_KNe-2hx9RKGPw&s=10",
    accentColor: "#007CC3",
    shortDescription:
      "Global IT consulting pioneer known for its Mysuru training campus and specialized hiring via HackWithInfy and InfyTQ.",
    overview:
      "Infosys helps global enterprises navigate digital transformation across cloud, AI (Topaz), and enterprise platforms. For Indian students, Infosys offers System Engineer, Digital Specialist Engineer (DSE), and Specialist Programmer (SP) tracks, alongside its world-renowned training ecosystem at Mysuru and Springboard learning platform.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Structured foundation training at Infosys Mysuru and continuous upskilling via Infosys Springboard.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build and modernize enterprise applications as a Systems Engineer, DSE, or Specialist Programmer.",
        technicalSkills: ["Programming Fundamentals", "DSA (for DSE/SP)", "SQL & DBMS", "Full-Stack Basics"],
        languagesAndTools: ["Java", "Python", "JavaScript", "SQL", "Angular / React"],
        concepts: ["OOP", "Data Structures", "REST APIs", "SDLC"],
        preparationTopics: [
          "Aptitude & pseudocode for Systems Engineer",
          "Greedy, DP, and graphs for HackWithInfy / Specialist Programmer",
        ],
      },
      {
        title: "Data Analyst",
        summary:
          "Support enterprise analytics, reporting, and data engineering engagements.",
        technicalSkills: ["SQL", "Data Modeling", "BI Dashboards", "Python"],
        languagesAndTools: ["SQL", "Python", "Power BI", "Tableau"],
        concepts: ["Data Warehousing", "KPI Reporting"],
        preparationTopics: [
          "SQL queries, data interpretation, and business problem framing",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech, M.E./M.Tech, MCA, M.Sc graduates (varies by hiring drive).",
      eligibleBranches: "CS, IT, ECE, EE, and allied branches (check specific drive notification).",
      experience: "Freshers (0–1 year) for campus/HackWithInfy tracks.",
      note: "Academic percentage criteria and backlog rules are specified per drive on Infosys Careers.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online assessment or HackWithInfy coding contest followed by technical & behavioral interviews.",
      rounds: [
        {
          name: "Online Test / HackWithInfy",
          detail: "Aptitude + Pseudocode + Verbal (Systems Engineer) or 3 coding problems (HackWithInfy for DSE/SP).",
        },
        {
          name: "Technical & HR Interview",
          detail: "Coding, DBMS, projects, and communication assessment.",
        },
      ],
    },
    links: [
      { label: "Infosys Careers", url: "https://www.infosys.com/careers.html", type: "Careers" },
      { label: "Infosys Freshers & Campus", url: "https://www.infosys.com/careers/graduates.html", type: "Students" },
      { label: "Infosys Springboard", url: "https://infyspringboard.onwingspan.com/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "wipro",
    name: "Wipro",
    category: "companies",
    industry: "IT Services, Cloud & Digital Transformation",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://www.wipro.com/",
    logo: favicon("wipro.com"),
    accentColor: "#341C75",
    shortDescription:
      "Global technology services and consulting company hiring freshers through Elite NTH, WILP, and Turbo programs.",
    overview:
      "Wipro delivers IT consulting, cloud, cybersecurity, and engineering services worldwide. It offers dedicated early-career pathways in India such as the Elite National Talent Hunt (NTH) for B.E./B.Tech graduates and the Work Integrated Learning Program (WILP) for BCA/B.Sc students.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Diverse project domains across healthcare, BFSI, and telecom, with structured early-career upskilling.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Develop, test, and support enterprise software and cloud migration projects.",
        technicalSkills: ["Core Programming", "SQL", "Web Basics", "Testing"],
        languagesAndTools: ["Java", "Python", "C", "SQL", "Git"],
        concepts: ["OOP", "Data Structures", "DBMS"],
        preparationTopics: [
          "Quantitative & logical aptitude, essay writing, and 2 coding questions",
        ],
      },
      {
        title: "Cybersecurity Analyst",
        summary:
          "Assist in security operations, identity management, and compliance audits for global clients.",
        technicalSkills: ["Networking Basics", "Security Operations", "Risk Assessment"],
        languagesAndTools: ["Linux", "SIEM Tools", "Python"],
        concepts: ["CIA Triad", "Firewalls & VPNs", "OWASP"],
        preparationTopics: [
          "Networking fundamentals and basic security concepts",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech (for Elite NTH / Turbo) or BCA/B.Sc (for WILP).",
      eligibleBranches: "CS, IT, ECE, EE, and other eligible branches per annual notification.",
      experience: "Freshers (0–1 year).",
      note: "Exact CGPA/percentage and gap-year rules are published in each year's Elite NTH / WILP notice.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online assessment (aptitude, communication, coding) followed by technical and HR interviews.",
      rounds: [
        {
          name: "Online Assessment",
          detail: "Aptitude, Logical Reasoning, Verbal, Essay Writing, and 2 coding problems.",
        },
        {
          name: "Technical & HR / Business Discussion",
          detail: "Core programming, resume projects, and adaptability.",
        },
      ],
    },
    links: [
      { label: "Wipro Careers", url: "https://careers.wipro.com/", type: "Careers" },
      { label: "Wipro Early Careers", url: "https://careers.wipro.com/early-careers", type: "Students" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "accenture",
    name: "Accenture",
    category: "companies",
    industry: "Management Consulting, Technology & Operations",
    headquarters: "Dublin, Ireland (Major India hubs: Bengaluru, Hyderabad, Pune, Gurugram, Mumbai, Chennai)",
    website: "https://www.accenture.com/",
    logo: favicon("accenture.com"),
    accentColor: "#A100FF",
    shortDescription:
      "Global consulting and tech powerhouse hiring across ASE, Full-Stack, Cloud, and Business Analyst roles in India.",
    overview:
      "Accenture combines strategy, technology consulting, and large-scale engineering delivery. In India, Accenture hires heavily from campuses and off-campus drives for Associate Software Engineer (ASE), Advanced Associate Software Engineer (AASE), and Consulting Analyst roles.",
    highlightsLabel: "Culture & Work Style",
    highlights:
      "Fast-paced client consulting exposure, strong diversity & inclusion focus, and cross-industry learning.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build cloud-native enterprise applications, SAP/Salesforce integrations, and modern web platforms.",
        technicalSkills: ["Programming Basics", "Pseudocode", "Cloud & Web", "Databases"],
        languagesAndTools: ["Java", "Python", "JavaScript", "SQL", "AWS / Azure"],
        concepts: ["OOP", "Networking & Cloud Basics", "SDLC"],
        preparationTopics: [
          "Cognitive & technical MCQs, pseudocode, and 2 coding problems",
          "Communication assessment (fluency, pronunciation, listening)",
        ],
      },
      {
        title: "Business Analyst",
        summary:
          "Analyze client workflows, document functional specs, and support digital transformation.",
        technicalSkills: ["Business Analysis", "Data Interpretation", "SQL", "Stakeholder Management"],
        languagesAndTools: ["Excel", "SQL", "PowerPoint", "Jira"],
        concepts: ["Agile Delivery", "Process Optimization"],
        preparationTopics: [
          "Case structuring, analytical reasoning, and clear communication",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech, M.E./M.Tech, MCA, or M.Sc (CS/IT) depending on the drive.",
      eligibleBranches: "All engineering streams are often eligible for ASE/AASE; verify the specific job posting.",
      experience: "Freshers (0–1 year).",
      note: "Active backlog and academic gap policies are specified in each Accenture recruitment drive.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Multi-stage assessment testing cognitive ability, coding, communication, and interview readiness.",
      rounds: [
        {
          name: "Cognitive & Technical Assessment",
          detail: "Aptitude, reasoning, pseudocode, and cloud/networking MCQs.",
        },
        {
          name: "Coding Round",
          detail: "2 programming questions in C/C++/Java/Python.",
        },
        {
          name: "Communication Assessment",
          detail: "Automated spoken-English clarity and comprehension test.",
        },
        {
          name: "Interview (Technical + HR)",
          detail: "Combined discussion on projects, problem-solving, and teamwork.",
        },
      ],
    },
    links: [
      { label: "Accenture Careers", url: "https://www.accenture.com/in-en/careers", type: "Careers" },
      { label: "Accenture Entry-Level & Internships", url: "https://www.accenture.com/in-en/careers/local/students-graduates", type: "Students" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },

  // =========================================================================
  // 2. DEFENCE (8)
  // =========================================================================
  {
    slug: "drdo",
    name: "DRDO",
    category: "defence",
    industry: "Defence Research & Development",
    headquarters: "New Delhi, India",
    website: "https://www.drdo.gov.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUM4wqVdvQ7ZKod7IfcnSWkqvfx54cG7eFJ3xCkB8-7Q&s=10",
    accentColor: "#1D4ED8",
    shortDescription:
      "India's premier defence R&D agency developing missiles, radar, avionics, AI, and indigenous defence systems.",
    overview:
      "The Defence Research and Development Organisation (DRDO) works under the Ministry of Defence with over 40 laboratories across India. Engineers and scientists join DRDO primarily as Scientist 'B' via RAC (Recruitment and Assessment Centre) using GATE scores, or as Senior Technical Assistants via CEPTAM, as well as through student internships and JRF fellowships.",
    highlightsLabel: "Mission & Impact",
    highlights:
      "Cutting-edge indigenous research in aerospace, electronics, armaments, naval systems, and cyber defence.",
    roles: [
      {
        title: "Scientist 'B' (Technical R&D)",
        summary:
          "Lead research, design, and testing of defence technologies across electronics, CS, mechanical, and aerospace labs.",
        technicalSkills: ["Core Engineering", "Research Methodology", "Simulation & Modeling", "Systems Engineering"],
        languagesAndTools: ["C/C++", "MATLAB", "Python", "CAD / Embedded Tools (branch-specific)"],
        concepts: ["Signals & Systems", "Control Systems", "Algorithms / OS / Networks", "Thermodynamics (ME)"],
        preparationTopics: [
          "Strong GATE preparation in your core engineering discipline",
          "Deep conceptual clarity on B.Tech final-year project",
        ],
      },
      {
        title: "Junior Research Fellow (JRF) / Intern",
        summary:
          "Work alongside DRDO scientists on time-bound research projects or 4–6 month student internships.",
        technicalSkills: ["Literature Review", "Prototyping", "Data Analysis"],
        languagesAndTools: ["Python", "MATLAB", "C++", "LabVIEW"],
        concepts: ["Domain-specific R&D fundamentals"],
        preparationTopics: [
          "Applying directly through individual DRDO lab notifications",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "First Class Bachelor's Degree in Engineering/Technology (B.E./B.Tech) or Master's in Science (for Scientist 'B').",
      eligibleBranches: "ECE, ME, CS/IT, EE, Aerospace, Chemical, Metallurgy, Physics, etc. (varies by vacancy).",
      experience: "Fresh graduates with valid GATE score (plus age limits as per RAC notification, typically 28 years for General category with relaxations).",
      note: "Must be an Indian citizen. Always check the official RAC notification for exact GATE paper codes and age relaxations.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Recruitment for Scientist 'B' is conducted by RAC (rac.gov.in) through GATE shortlisting and personal interview.",
      rounds: [
        {
          name: "GATE Score Shortlisting / Written Exam",
          detail: "Shortlisting based on valid GATE score (or RAC descriptive exam where notified).",
        },
        {
          name: "Personal Interview",
          detail: "In-depth technical panel interview testing core engineering fundamentals and application.",
        },
        {
          name: "Medical & Document Verification",
          detail: "Standard government medical fitness and credential verification.",
        },
      ],
    },
    links: [
      { label: "DRDO Official Website", url: "https://www.drdo.gov.in/", type: "Careers" },
      { label: "RAC Recruitment Portal", url: "https://rac.gov.in/", type: "Recruitment" },
      { label: "DRDO CEPTAM Portal", url: "https://www.drdo.gov.in/drdo/ceptam-notice-board", type: "Recruitment" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "isro",
    name: "ISRO",
    category: "defence",
    industry: "Space Technology & Aerospace Research",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://www.isro.gov.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh31XPoVxLrFcE3BR1QunRQmRngHVCCrMa7BAxcjhSOQ&s=10",
    accentColor: "#F97316",
    shortDescription:
      "India's national space agency behind Chandrayaan, Aditya-L1, and Gaganyaan—hiring engineers via ICRB.",
    overview:
      "The Indian Space Research Organisation (ISRO) designs, builds, and launches satellites and launch vehicles from centers like VSSC, URSC, SAC, and SDSC. Engineering graduates join primarily as Scientist/Engineer 'SC' through the ISRO Centralised Recruitment Board (ICRB) exam, while students can apply for internships at specific ISRO centers.",
    highlightsLabel: "Mission & Impact",
    highlights:
      "High-reliability spaceflight engineering, planetary exploration, satellite communication, and Earth observation.",
    roles: [
      {
        title: "Scientist / Engineer 'SC'",
        summary:
          "Design flight software, avionics, propulsion, structural systems, or satellite payloads.",
        technicalSkills: ["Core Engineering", "Embedded & Real-Time Systems", "Control & Simulation"],
        languagesAndTools: ["C", "C++", "Python", "MATLAB", "VHDL/Verilog"],
        concepts: ["Operating Systems", "Digital Electronics", "Control Systems", "Orbital Mechanics (Aero)"],
        preparationTopics: [
          "Previous ICRB question papers (conceptual + numerical)",
          "Core B.Tech subjects—ISRO panels focus heavily on fundamentals",
        ],
      },
      {
        title: "ISRO Student Intern / Project Trainee",
        summary:
          "Short-term academic internships (4–8 weeks) or semester projects at ISRO centers.",
        technicalSkills: ["Academic Research", "Data Processing", "Software/Hardware Prototyping"],
        languagesAndTools: ["Python", "MATLAB", "C/C++"],
        concepts: ["Remote Sensing / GIS / Core Engineering"],
        preparationTopics: [
          "Check individual center portals (VSSC, SAC, NRSC, IIRS) for seasonal applications",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech or equivalent in First Class with minimum 65% marks or 6.84 CGPA (per standard ICRB norms).",
      eligibleBranches: "ECE, Mechanical, Computer Science, Electrical, Aerospace (varies by ICRB cycle).",
      experience: "Fresh graduates (Indian citizens); age limits apply per ICRB notification.",
      note: "Verify exact percentage/CGPA, GATE vs. ICRB written exam format, and age criteria in the active ICRB advertisement.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Conducted by ICRB through a written examination (or GATE-based shortlisting when notified) and interview.",
      rounds: [
        {
          name: "ICRB Written Examination",
          detail: "Objective technical test covering core B.Tech syllabus plus aptitude.",
        },
        {
          name: "Technical Interview",
          detail: "Rigorous panel interview on core fundamentals, problem-solving, and B.Tech project.",
        },
      ],
    },
    links: [
      { label: "ISRO Careers Portal", url: "https://www.isro.gov.in/Careers.html", type: "Careers" },
      { label: "ISRO Student Internships", url: "https://www.isro.gov.in/Students.html", type: "Students" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "hal",
    name: "HAL",
    category: "defence",
    industry: "Aerospace & Defence Manufacturing (Navratna PSU)",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://hal-india.co.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmpfwBfFajCIRd6jgN6ack4o9ulyx2mrxiThfP4RUU7Q&s=10",
    accentColor: "#2563EB",
    shortDescription:
      "Hindustan Aeronautics Limited—India's flagship aerospace PSU building fighter aircraft, helicopters, and avionics.",
    overview:
      "HAL designs, manufactures, and maintains aircraft, helicopters, and aero-engines including Tejas LCA, Dhruv ALH, and Prachand LCH. Fresh engineering graduates join HAL as Management Trainees (Technical) or Design Trainees.",
    highlightsLabel: "Mission & Impact",
    highlights:
      "End-to-end aerospace manufacturing, flight testing, avionics integration, and defence self-reliance.",
    roles: [
      {
        title: "Design Trainee / Management Trainee (Technical)",
        summary:
          "Work on aircraft structures, propulsion, avionics software, or production engineering.",
        technicalSkills: ["Aerospace/Mechanical/Electronics Design", "CAD/CAE", "Quality & Manufacturing"],
        languagesAndTools: ["CATIA", "ANSYS", "C/C++", "MATLAB"],
        concepts: ["Aerodynamics / Strength of Materials", "Avionics & Control", "Manufacturing Processes"],
        preparationTopics: [
          "Core GATE-level technical subjects plus quantitative/verbal aptitude",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Full-time Bachelor's Degree in Engineering/Technology (Mechanical, Electrical, Electronics, Aeronautical, CS, etc.).",
      eligibleBranches: "Mechanical, Electronics, Electrical, Aeronautical, Computer Science (per annual notification).",
      experience: "Freshers; upper age limit typically 28 years for General category (with statutory relaxations).",
      note: "Check HAL's official Careers page for whether selection uses HAL's online test or GATE.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online Selection Test (Aptitude + General Awareness + Technical) followed by Personal Interview.",
      rounds: [
        {
          name: "Online Selection Test",
          detail: "Multiple-choice exam covering General Awareness, English/Reasoning, and concerned engineering discipline.",
        },
        {
          name: "Personal Interview",
          detail: "Technical and HR evaluation at HAL.",
        },
      ],
    },
    links: [
      { label: "HAL Official Careers", url: "https://hal-india.co.in/career", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "bel",
    name: "BEL",
    category: "defence",
    industry: "Defence Electronics & Radar Systems (Navratna PSU)",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://bel-india.in/",
    logo: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtwDjt0XGSxCdAVZcy3AlVRoRwiQmDyhUxpZWAcjwUFQ&s=10",
    accentColor: "#0284C7",
    shortDescription:
      "Bharat Electronics Limited—building radars, military communications, EVMs, and naval electronic systems.",
    overview:
      "BEL is a Navratna PSU under the Ministry of Defence specializing in advanced electronic products for the Indian Armed Forces. Fresh graduates join as Probationary Engineers, Trainee Engineers, or Project Engineers across its nine manufacturing units.",
    highlightsLabel: "Mission & Impact",
    highlights:
      "Indigenous defence electronics, radar systems, C4I software, and electronic warfare.",
    roles: [
      {
        title: "Probationary Engineer / Trainee Engineer",
        summary:
          "Design, test, and integrate embedded systems, RF/radar hardware, and defence software.",
        technicalSkills: ["Embedded Systems", "RF & Communication", "Software Engineering", "Testing & QA"],
        languagesAndTools: ["C", "C++", "VHDL/Verilog", "Python", "MATLAB"],
        concepts: ["Digital Signal Processing", "Microcontrollers", "Networking & Security"],
        preparationTopics: [
          "Core ECE/CS/ME engineering fundamentals and aptitude",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "First Class B.E./B.Tech/B.Sc Engineering in Electronics, Mechanical, Computer Science, Electrical, etc.",
      eligibleBranches: "ECE, CS, Mechanical, Electrical (varies by unit/advertisement).",
      experience: "Probationary Engineer: Freshers (0 years). Trainee/Project Engineer: 0–2+ years depending on post.",
      note: "Refer to BEL's active recruitment advertisement for exact age and percentage rules.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Written Test (or GATE-based shortlisting where specified) followed by Interview.",
      rounds: [
        {
          name: "Written Test",
          detail: "Technical discipline questions plus General Aptitude.",
        },
        {
          name: "Personal Interview",
          detail: "Technical depth and suitability for defence electronics projects.",
        },
      ],
    },
    links: [
      { label: "BEL Official Careers", url: "https://bel-india.in/careers/", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "bhel",
    name: "BHEL",
    category: "defence",
    industry: "Heavy Engineering, Power & Defence Equipment (Maharatna PSU)",
    headquarters: "New Delhi, India",
    website: "https://www.bhel.com/",
    logo: " https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxoP1UsIvE76UYmrq3P_Z3KX3t_Ct6xmpWIvVM5BJYsA&s=10",
    accentColor: "#1E40AF",
    shortDescription:
      "Bharat Heavy Electricals Limited—India's largest power and heavy engineering PSU, also supplying naval and defence systems.",
    overview:
      "BHEL is a Maharatna PSU under the Ministry of Heavy Industries that manufactures power generation equipment, industrial systems, and defence/aerospace hardware including naval guns and simulators. Engineers join as Engineer Trainees (ET).",
    highlightsLabel: "Mission & Impact",
    highlights:
      "Large-scale national infrastructure, clean energy equipment, and strategic defence manufacturing.",
    roles: [
      {
        title: "Engineer Trainee (ET)",
        summary:
          "Work across design, manufacturing, erection & commissioning, or R&D in heavy electrical and mechanical systems.",
        technicalSkills: ["Power Systems", "Thermal & Fluid Engineering", "Manufacturing & Control"],
        languagesAndTools: ["AutoCAD", "ANSYS", "MATLAB", "PLC/SCADA"],
        concepts: ["Thermodynamics", "Electrical Machines", "Control Systems"],
        preparationTopics: [
          "Core engineering fundamentals + BHEL CBT / GATE syllabus",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Full-time Bachelor's Degree in Engineering/Technology (Mechanical, Electrical, Civil, Chemical, Metallurgy, etc.).",
      eligibleBranches: "Mechanical, Electrical, Civil, Metallurgy, Chemical, Electronics (per notification).",
      experience: "Fresh graduates; age limits apply per BHEL recruitment advertisement.",
      note: "Check BHEL's official recruitment portal for current Engineer Trainee selection mode.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Computer Based Examination followed by Personal Interview.",
      rounds: [
        {
          name: "Computer Based Test (CBT)",
          detail: "Technical subject knowledge, Reasoning, General Knowledge, and English.",
        },
        {
          name: "Personal Interview",
          detail: "Core engineering concepts and PSU readiness.",
        },
      ],
    },
    links: [
      { label: "BHEL Recruitment Portal", url: "https://careers.bhel.in/", type: "Recruitment" },
      { label: "BHEL Official Website", url: "https://www.bhel.com/", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "indian-army",
    name: "Indian Army",
    category: "defence",
    industry: "Armed Forces & Defence Operations",
    headquarters: "New Delhi, India",
    website: "https://joinindianarmy.nic.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE-Tqvh_Bo6OeYXTuuiPqgFwPC4rAIAgZlFi86UApyeA&s=10",
    accentColor: "#4D7C0F",
    shortDescription:
      "Lead troops, technology corps, and national security operations through CDS, TGC, SSC Tech, and NDA officer entries.",
    overview:
      "The Indian Army offers prestigious officer commissions in both combat arms and technical branches (Corps of Signals, Electronics & Mechanical Engineers, Engineers). Engineering students have dedicated direct-SSB entries like TGC (Technical Graduate Course) and SSC (Tech) without a written exam, alongside UPSC CDS.",
    highlightsLabel: "Mission & Impact",
    highlights:
      "Unmatched leadership training at IMA/OTA, lifelong camaraderie, and direct service to the nation.",
    roles: [
      {
        title: "Commissioned Officer (Technical — TGC / SSC Tech)",
        summary:
          "Lead engineering, signals, cyber, and mechanical units supporting Army operations.",
        technicalSkills: ["Engineering Leadership", "Communications & Electronics", "Cyber & IT Operations"],
        languagesAndTools: ["Field Communication Systems", "Networking", "Core Engineering"],
        concepts: ["Officer Like Qualities (OLQs)", "Tactical & Technical Planning"],
        preparationTopics: [
          "5-day SSB Interview: OIR, PPDT, Psychological Tests, GTO tasks, and Personal Interview",
          "Physical fitness and current affairs",
        ],
      },
      {
        title: "Commissioned Officer (Non-Technical — CDS / NDA)",
        summary:
          "Command infantry, artillery, armoured corps, and logistics units.",
        technicalSkills: ["Command & Leadership", "Physical Endurance", "Strategic Decision Making"],
        languagesAndTools: ["N/A — Armed Forces Training"],
        concepts: ["General Awareness", "Mathematics & English (CDS)", "OLQs"],
        preparationTopics: [
          "UPSC CDS written exam + SSB Interview preparation",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech (for TGC / SSC Tech); Any graduate degree (for CDS IMA/OTA); 10+2 (for NDA/TES).",
      eligibleBranches: "CS, IT, ECE, EE, Mechanical, Civil, etc. for Technical entries; any stream for IMA/OTA.",
      experience: "Unmarried graduates/final-year students meeting official age limits (e.g., 20–27 years for TGC/SSC Tech).",
      note: "Exact age windows, marital status, and medical standards are published in each official Join Indian Army notification.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Written Exam (UPSC NDA/CDS) or CGPA-based Shortlisting (TGC/SSC Tech), followed by 5-day SSB and Medicals.",
      rounds: [
        {
          name: "UPSC Written Exam or Direct Shortlisting",
          detail: "CDS/NDA require UPSC exam; TGC/SSC Tech shortlist directly on B.Tech marks.",
        },
        {
          name: "5-Day SSB Interview",
          detail: "Stage I (Screening: OIR + PPDT) and Stage II (Psych, GTO outdoor tasks, Personal Interview, Conference).",
        },
        {
          name: "Medical Examination & Merit List",
          detail: "Comprehensive Army medical board followed by All-India Merit List.",
        },
      ],
    },
    links: [
      { label: "Join Indian Army (Official)", url: "https://joinindianarmy.nic.in/", type: "Recruitment" },
      { label: "UPSC Official Portal", url: "https://upsc.gov.in/", type: "Recruitment" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "indian-navy",
    name: "Indian Navy",
    category: "defence",
    industry: "Maritime Defence & Naval Engineering",
    headquarters: "New Delhi, India",
    website: "https://www.joinindiannavy.gov.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSt-uanVJhHh_OWNc8cTNQm3NFDkx0rJ_EFn7mQn2k_Yw&s=10",
    accentColor: "#0369A1",
    shortDescription:
      "Serve at sea and in naval R&D across Executive, Technical (Engineering/Electrical), and Education officer branches.",
    overview:
      "The Indian Navy protects India's maritime borders and operates surface ships, submarines, naval aviation, and advanced electronic warfare systems. Engineering students can apply via direct SSB entries (Short Service Commission in Engineering, Electrical, Naval Architecture, IT) or through UPSC CDS / 10+2 B.Tech Cadet Entry.",
    highlightsLabel: "Mission & Impact",
    highlights:
      "High-tech maritime platforms, global naval deployments, and training at the Indian Naval Academy (INA), Ezhimala.",
    roles: [
      {
        title: "Naval Officer — Technical (Engineering / Electrical / IT)",
        summary:
          "Maintain and operate marine propulsion, weapons electronics, radar, and naval IT networks.",
        technicalSkills: ["Marine/Electrical/IT Systems", "Control & Automation", "Network Security"],
        languagesAndTools: ["Embedded Systems", "Networking", "Core Engineering"],
        concepts: ["Naval Engineering", "Officer Like Qualities (OLQs)"],
        preparationTopics: [
          "5-day SSB Interview stages and naval awareness",
          "Core engineering basics for technical interview questions",
        ],
      },
      {
        title: "Naval Officer — Executive (GS / Pilot / Observer)",
        summary:
          "Command naval vessels, naval aviation operations, and maritime logistics.",
        technicalSkills: ["Navigation & Seamanship", "Decision Making", "Team Leadership"],
        languagesAndTools: ["N/A — Naval Training"],
        concepts: ["Maritime Strategy", "OLQs"],
        preparationTopics: [
          "UPSC CDS or Direct Entry SSB preparation + physical fitness",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech with minimum 60% marks for most SSC Technical/IT/Executive entries (verify active notification).",
      eligibleBranches: "Mechanical, Marine, Electrical, Electronics, CS/IT, Naval Architecture (branch-specific entries).",
      experience: "Fresh graduates / final-year students meeting age & gender eligibility for each entry.",
      note: "Medical standards (including eyesight) vary by Executive vs. Technical branch; check Join Indian Navy.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Shortlisting based on B.E./B.Tech marks (or UPSC CDS/INET), followed by 5-day SSB and Medicals.",
      rounds: [
        {
          name: "Application Shortlisting / Written Exam",
          detail: "Direct SSC entries shortlist by normalized academic percentage; CDS/NDA use UPSC exams.",
        },
        {
          name: "5-Day SSB Interview",
          detail: "Stage I screening and Stage II psychological, GTO, and personal interview assessments.",
        },
        {
          name: "Medicals & INA Merit List",
          detail: "Naval medical board and final merit selection for INA Ezhimala.",
        },
      ],
    },
    links: [
      { label: "Join Indian Navy (Official)", url: "https://www.joinindiannavy.gov.in/", type: "Recruitment" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "indian-air-force",
    name: "Indian Air Force",
    category: "defence",
    industry: "Aerospace Defence & Air Operations",
    headquarters: "New Delhi, India",
    website: "https://indianairforce.nic.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT-aUf5r6kbWAImZ4V3N4HOJDFeCe6fDt3LMSLEP8Y5Q&s",
    accentColor: "#0EA5E9",
    shortDescription:
      "Touch the sky with glory—officer careers in Flying, Ground Duty (Technical), and Ground Duty (Non-Technical) via AFCAT & CDS.",
    overview:
      "The Indian Air Force (IAF) operates fighter jets, transport aircraft, helicopters, radar networks, and cyber/IT defense systems. Graduates and engineering students join primarily through AFCAT (Air Force Common Admission Test) twice a year, or via UPSC CDS and NCC Special Entry.",
    highlightsLabel: "Mission & Impact",
    highlights:
      "World-class aviation, aerospace engineering, and officer training at the Air Force Academy (AFA), Dundigal.",
    roles: [
      {
        title: "Ground Duty (Technical) — Aeronautical Engineering",
        summary:
          "Manage aircraft maintenance, avionics, radar, and communication systems (AE-L & AE-M branches).",
        technicalSkills: ["Aeronautical / Electronics / Mechanical Engineering", "Avionics", "Systems Maintenance"],
        languagesAndTools: ["Embedded & Radar Systems", "Core Engineering"],
        concepts: ["Aerodynamics / Propulsion", "Communication & Radar Principles"],
        preparationTopics: [
          "AFCAT exam (Verbal, GK, Numerical, Reasoning) + AFSB Interview",
        ],
      },
      {
        title: "Flying Branch & Ground Duty (Non-Technical)",
        summary:
          "Serve as a fighter/transport/helicopter pilot or in Administration, Logistics, Accounts, and Meteorology.",
        technicalSkills: ["Situational Awareness", "Leadership", "Logistics & Operations"],
        languagesAndTools: ["N/A — IAF Training"],
        concepts: ["Officer Like Qualities (OLQs)", "Spatial & Psychomotor Aptitude (CPSS for Flying)"],
        preparationTopics: [
          "AFCAT / CDS written exam, AFSB Interview, and CPSS (for Flying branch)",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Graduate / B.E. / B.Tech with minimum 60% marks in graduation (plus 50% in Physics & Maths in 10+2 for Flying/Technical).",
      eligibleBranches: "ECE, EE, Mechanical, Aeronautical, CS/IT (for AE-L / AE-M); any graduate for Admin/Logistics.",
      experience: "Age typically 20–24 (Flying) and 20–26 (Ground Duty) as per AFCAT notification.",
      note: "Always verify exact branch-wise degree equivalence in the official AFCAT notification.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "AFCAT online exam followed by AFSB (Air Force Selection Board) Interview and Medical Examination.",
      rounds: [
        {
          name: "AFCAT Online Examination",
          detail: "2-hour objective test covering General Awareness, Verbal Ability, Numerical Ability, and Reasoning.",
        },
        {
          name: "AFSB Interview (5 days)",
          detail: "Stage I (OIR + PPDT) and Stage II (Psych, GTO, Interview), plus CPSS for Flying branch.",
        },
        {
          name: "Medical Examination & Merit List",
          detail: "IAF Medical Board at AFCME/IAM followed by final merit list.",
        },
      ],
    },
    links: [
      { label: "IAF AFCAT Official Portal", url: "https://afcat.cdac.in/AFCAT/", type: "Recruitment" },
      { label: "Indian Air Force Official", url: "https://indianairforce.nic.in/", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },

  // =========================================================================
  // 3. CULTURE (6)
  // =========================================================================
  {
    slug: "ministry-of-culture",
    name: "Ministry of Culture",
    category: "culture",
    industry: "Public Policy, Heritage & Cultural Administration",
    headquarters: "Shastri Bhawan, New Delhi, India",
    website: "https://www.indiaculture.gov.in/",
    logo: favicon("indiaculture.gov.in"),
    accentColor: "#D97706",
    shortDescription:
      "Central government ministry overseeing India's museums, archives, archaeology (ASI), fellowships, and cultural scholarships.",
    overview:
      "The Ministry of Culture is responsible for preserving and promoting India's tangible and intangible cultural heritage. Beyond civil services postings, the Ministry runs national scholarship and fellowship schemes (such as CCRT scholarships and Senior/Junior Fellowships in culture), museum internships, and young professional engagements.",
    highlightsLabel: "Cultural Focus",
    highlights:
      "National cultural policy, heritage conservation, museum curation, and artist fellowships across India.",
    roles: [
      {
        title: "Cultural Fellowship / Scholarship Recipient",
        summary:
          "Conduct independent research or advanced training in classical arts, folk traditions, or heritage studies.",
        technicalSkills: ["Archival Research", "Cultural Documentation", "Fieldwork"],
        languagesAndTools: ["Academic Writing", "Digital Archiving"],
        concepts: ["Intangible Cultural Heritage", "Indian Art History"],
        preparationTopics: [
          "Crafting a clear research/artistic proposal with verifiable mentor/institution backing",
        ],
      },
      {
        title: "Museum & Heritage Intern / Young Professional",
        summary:
          "Support curation, exhibition design, digitization, and public outreach across national museums and archives.",
        technicalSkills: ["Curation Support", "Cataloguing", "Public Outreach"],
        languagesAndTools: ["Documentation Tools", "Digital Asset Management"],
        concepts: ["Museology", "Conservation Ethics"],
        preparationTopics: [
          "Knowledge of Indian heritage institutions (ASI, National Museum, NAI)",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Varies by scheme: Graduate/Postgraduate in Arts, History, Museology, or demonstrated artistic mastery for fellowships.",
      eligibleBranches: "History, Archaeology, Fine Arts, Performing Arts, Literature, Museology, Public Policy.",
      experience: "Scholarships/Internships: students & young artists. Fellowships: age/experience criteria vary by scheme.",
      note: "Check the Ministry's official Schemes & Vacancies pages for current application windows.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Selection depends on the program—expert committee evaluation for fellowships, or UPSC/SSC/contractual recruitment for staff.",
      rounds: [
        {
          name: "Proposal / Portfolio Submission",
          detail: "Detailed project proposal, academic records, or recordings of artistic work.",
        },
        {
          name: "Expert Committee Review / Interview",
          detail: "Evaluation by subject-matter experts in arts, heritage, or cultural administration.",
        },
      ],
    },
    links: [
      { label: "Ministry of Culture (Official)", url: "https://www.indiaculture.gov.in/", type: "Careers" },
      { label: "Schemes & Fellowships", url: "https://www.indiaculture.gov.in/schemes", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "iccr",
    name: "ICCR",
    category: "culture",
    industry: "International Cultural Diplomacy & Exchange",
    headquarters: "Azad Bhavan, New Delhi, India",
    website: "https://www.iccr.gov.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYz6f968_h-wI5blm-N9sXdV2ESDL9kHrnTQf5KBzm5g&s=10",
    accentColor: "#B45309",
    shortDescription:
      "Indian Council for Cultural Relations—building global cultural bridges through fellowships, artist exchanges, and international centers.",
    overview:
      "Founded in 1950 by Maulana Abul Kalam Azad, ICCR operates under the Ministry of External Affairs to foster cultural exchange between India and the world. ICCR manages Indian Cultural Centres abroad, supports international student scholarships, and curates global festivals and academic chairs.",
    highlightsLabel: "Cultural Focus",
    highlights:
      "Global cultural diplomacy, international artist delegations, and academic exchange programs.",
    roles: [
      {
        title: "Cultural Program & Exchange Coordinator",
        summary:
          "Coordinate international festivals, visiting artist delegations, and cultural center programming.",
        technicalSkills: ["Event & Festival Management", "Cross-Cultural Communication", "Program Administration"],
        languagesAndTools: ["Project Coordination Tools", "Multilingual Communication"],
        concepts: ["Cultural Diplomacy", "International Protocol"],
        preparationTopics: [
          "Awareness of India's cultural outreach and international relations",
        ],
      },
      {
        title: "Empanelled Artist / Cultural Fellow",
        summary:
          "Represent Indian classical dance, music, or visual arts on international stages through ICCR empanelment.",
        technicalSkills: ["Artistic Mastery", "Stage Presentation", "Lecture-Demonstrations"],
        languagesAndTools: ["Performing / Visual Arts Practice"],
        concepts: ["Classical & Folk Traditions"],
        preparationTopics: [
          "Audition/empanelment guidelines published on ICCR's official portal",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Varies by role: Bachelor's/Master's in International Relations, Arts, or Cultural Studies for administrative roles; established artistic credentials for empanelment.",
      eligibleBranches: "Humanities, International Relations, Performing Arts, Cultural Studies.",
      experience: "Depends on specific ICCR vacancy, internship, or empanelment cycle.",
      note: "Consult ICCR's official Vacancies and Empanelment notices for exact eligibility.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Application review followed by written/skill tests or expert committee auditions depending on the track.",
      rounds: [
        {
          name: "Application & Credential Screening",
          detail: "Review of academic/professional background or artistic portfolio.",
        },
        {
          name: "Interview / Expert Audition",
          detail: "Panel assessment for administrative posts or live/recorded audition for artists.",
        },
      ],
    },
    links: [
      { label: "ICCR Official Portal", url: "https://www.iccr.gov.in/", type: "Careers" },
      { label: "ICCR Vacancies & Notices", url: "https://www.iccr.gov.in/vacancies", type: "Recruitment" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "ignca",
    name: "IGNCA",
    category: "culture",
    industry: "Arts Research, Digital Archives & Cultural Studies",
    headquarters: "New Delhi, India",
    website: "https://ignca.gov.in/",
    logo: favicon("ignca.gov.in"),
    accentColor: "#9333EA",
    shortDescription:
      "Indira Gandhi National Centre for the Arts—an autonomous center for interdisciplinary arts research, manuscripts, and conservation.",
    overview:
      "IGNCA serves as a major national hub for research, publication, and conservation across visual and performing arts, folklore, and manuscriptology. Students and researchers can pursue Post Graduate Diploma courses, research fellowships, and internships in conservation, cultural informatics, and archival studies.",
    highlightsLabel: "Cultural Focus",
    highlights:
      "Interdisciplinary arts research, National Mission for Manuscripts, and digital cultural archiving.",
    roles: [
      {
        title: "Research Associate / Project Fellow",
        summary:
          "Contribute to cultural documentation, manuscript digitization, and academic publications.",
        technicalSkills: ["Qualitative Research", "Archival Cataloguing", "Academic Writing"],
        languagesAndTools: ["Archival Databases", "Digital Documentation"],
        concepts: ["Indology", "Art History", "Folklore Studies"],
        preparationTopics: [
          "Research methodology and familiarity with Indian textual/visual traditions",
        ],
      },
      {
        title: "PG Diploma Trainee / Intern",
        summary:
          "Train in Preventive Conservation, Cultural Informatics, or Buddhist/Heritage Studies.",
        technicalSkills: ["Conservation Techniques", "Museum Documentation", "Metadata Standards"],
        languagesAndTools: ["Digital Archiving Tools"],
        concepts: ["Heritage Preservation", "Cultural Informatics"],
        preparationTopics: [
          "Check IGNCA academic admissions for annual PG Diploma schedules",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Graduate or Postgraduate degree in Arts, Humanities, Museology, Conservation, or Library/Information Science (varies by post).",
      eligibleBranches: "History, Art History, Sanskrit/Languages, Museology, Anthropology, Fine Arts.",
      experience: "Internships & PG Diplomas: fresh graduates. Research Fellows: Master's/PhD or relevant research experience.",
      note: "Exact qualifications and stipends are listed in individual IGNCA recruitment/academic notices.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Academic merit and research proposal review followed by personal interview.",
      rounds: [
        {
          name: "Application Shortlisting",
          detail: "Based on academic record, statement of purpose, or research background.",
        },
        {
          name: "Panel Interview",
          detail: "Discussion on subject knowledge and proposed research/project work.",
        },
      ],
    },
    links: [
      { label: "IGNCA Official Website", url: "https://ignca.gov.in/", type: "Careers" },
      { label: "IGNCA Vacancies & Fellowships", url: "https://ignca.gov.in/vacancies/", type: "Recruitment" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "national-school-of-drama",
    name: "National School of Drama",
    category: "culture",
    industry: "Theatre, Performing Arts & Stagecraft Education",
    headquarters: "New Delhi, India",
    website: "https://nsd.gov.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4pN33ChDh2p17f4g1WWJ4aoP1-8NbPdD98tb441iCJg&s=10",
    accentColor: "#DC2626",
    shortDescription:
      "India's premier theatre training institution—offering a 3-year Diploma in Dramatic Arts, Repertory Company, and fellowships.",
    overview:
      "Established in 1959, the National School of Drama (NSD) is an autonomous institution under the Ministry of Culture that has trained generations of acclaimed actors, directors, and stage designers. Students can apply for its flagship 3-year Diploma in Dramatic Arts, join the NSD Repertory Company, or participate in regional theatre workshops.",
    highlightsLabel: "Cultural Focus",
    highlights:
      "Intensive conservatory training in acting, direction, stagecraft, lighting, and classical & contemporary theatre.",
    roles: [
      {
        title: "Dramatic Arts Trainee (3-Year Diploma)",
        summary:
          "Full-time conservatory training in acting, direction, scenic design, costume, and theatre history.",
        technicalSkills: ["Acting & Voice", "Stage Direction", "Lighting & Set Design", "Dramaturgy"],
        languagesAndTools: ["Hindi & English Theatre", "Stagecraft Tools"],
        concepts: ["Natyashastra", "Modern & Folk Theatre Traditions"],
        preparationTopics: [
          "Preparing monologues, theatre portfolio, and participating in amateur/college productions",
        ],
      },
      {
        title: "Theatre Artist / Repertory Member",
        summary:
          "Perform and tour nationally and internationally with the NSD Repertory Company.",
        technicalSkills: ["Live Performance", "Ensemble Work", "Production Management"],
        languagesAndTools: ["Stage Production"],
        concepts: ["Repertory Theatre"],
        preparationTopics: [
          "Strong stage experience and audition readiness",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Graduation in any discipline from a recognized university (for the 3-year Diploma), plus documented theatre participation.",
      eligibleBranches: "Open to graduates of any stream with active theatre experience and working knowledge of Hindi and English.",
      experience: "Typically requires participation in at least 6 theatre productions and age within official limits (check annual prospectus).",
      note: "Always verify exact age limits and audition requirements in the current NSD Admission Prospectus.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Two-stage national audition and intensive theatre workshop conducted by NSD faculty.",
      rounds: [
        {
          name: "Preliminary Audition",
          detail: "Held across regional centers—evaluates voice, movement, improvisation, and prepared pieces.",
        },
        {
          name: "Final 5-Day Workshop (New Delhi)",
          detail: "Intensive collaborative workshop and interview to assess artistic depth and adaptability.",
        },
      ],
    },
    links: [
      { label: "NSD Official Website", url: "https://nsd.gov.in/", type: "Careers" },
      { label: "NSD Admissions & Notices", url: "https://nsd.gov.in/delhi/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "sangeet-natak-akademi",
    name: "Sangeet Natak Akademi",
    category: "culture",
    industry: "Music, Dance & Drama Preservation",
    headquarters: "Rabindra Bhavan, New Delhi, India",
    website: "https://www.sangeetnatak.gov.in/",
    logo: favicon("sangeetnatak.gov.in"),
    accentColor: "#EA580C",
    shortDescription:
      "India's National Academy for Music, Dance, and Drama—supporting performing artists through awards, grants, and archival fellowships.",
    overview:
      "Sangeet Natak Akademi is the apex national body for performing arts in India. It documents vanishing art forms, runs constituent academies (like Kathak Kendra and Jawaharlal Nehru Manipur Dance Academy), awards the Ustad Bismillah Khan Yuva Puraskar, and offers grants and archival/administrative roles.",
    highlightsLabel: "Cultural Focus",
    highlights:
      "Preservation of classical, folk, and tribal performing arts, audio-visual archiving, and artist recognition.",
    roles: [
      {
        title: "Performing Arts Fellow / Grant Recipient",
        summary:
          "Undertake research, documentation, or guru-shishya training in Indian music, dance, or theatre.",
        technicalSkills: ["Performance Practice", "Field Documentation", "Archival Research"],
        languagesAndTools: ["Audio/Video Documentation", "Research Writing"],
        concepts: ["Indian Classical & Folk Traditions"],
        preparationTopics: [
          "Clear project proposal and documented artistic lineage/training",
        ],
      },
      {
        title: "Archival & Program Assistant",
        summary:
          "Manage audio-visual archives, festival logistics, and artist documentation.",
        technicalSkills: ["Media Archiving", "Event Coordination", "Cataloguing"],
        languagesAndTools: ["Digital Media Tools", "Database Management"],
        concepts: ["Cultural Preservation"],
        preparationTopics: [
          "Understanding of Indian performing arts traditions and archival standards",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Varies by program: Graduate/Postgraduate in Performing Arts or Humanities for staff; recognized training for grants/awards.",
      eligibleBranches: "Music, Dance, Theatre, Cultural Studies, Mass Communication, Archival Studies.",
      experience: "Depends on specific grant, fellowship, or recruitment notification.",
      note: "Check Sangeet Natak Akademi's official circulars for active grant and vacancy criteria.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Committee-based evaluation of artistic/research credentials or standard written/interview selection for staff.",
      rounds: [
        {
          name: "Application & Portfolio Review",
          detail: "Evaluation of recordings, project proposals, or academic qualifications.",
        },
        {
          name: "Expert Panel Interview",
          detail: "Assessment by Akademi experts and administrators.",
        },
      ],
    },
    links: [
      { label: "Sangeet Natak Akademi (Official)", url: "https://www.sangeetnatak.gov.in/", type: "Careers" },
      { label: "SNA Vacancies & Notices", url: "https://www.sangeetnatak.gov.in/vacancies", type: "Recruitment" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "sahitya-akademi",
    name: "Sahitya Akademi",
    category: "culture",
    industry: "Literature, Publishing & Translation",
    headquarters: "Rabindra Bhavan, New Delhi, India",
    website: "https://sahitya-akademi.gov.in/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUvmQApcQLGuMCXUkdu3BmVeG9kp6qSWxg3m5pgkVlsQ&s=10",
    accentColor: "#0D9488",
    shortDescription:
      "India's National Academy of Letters—promoting literature, translation, and publishing across 24 Indian languages.",
    overview:
      "Sahitya Akademi is dedicated to the promotion of literature in 24 recognized Indian languages. It publishes books, journals, and encyclopedias, organizes literary festivals and seminars, and supports writers and translators through awards (Yuva Puraskar, Bal Sahitya Puraskar) and editorial/library fellowships.",
    highlightsLabel: "Cultural Focus",
    highlights:
      "Multilingual literary publishing, translation programs, and national literary archiving.",
    roles: [
      {
        title: "Editorial & Translation Associate",
        summary:
          "Edit literary manuscripts, coordinate translations between Indian languages, and support academic journals.",
        technicalSkills: ["Editing & Proofreading", "Literary Translation", "Publishing Workflows"],
        languagesAndTools: ["Multilingual Proficiency", "Editorial Style Guides"],
        concepts: ["Indian Literature", "Translation Studies"],
        preparationTopics: [
          "Strong command of English/Hindi and at least one other Indian language",
        ],
      },
      {
        title: "Library & Literary Program Assistant",
        summary:
          "Curate literary collections, manage library catalogs, and organize author seminars.",
        technicalSkills: ["Library Science", "Cataloguing", "Event Organization"],
        languagesAndTools: ["Library Management Systems"],
        concepts: ["Bibliography & Archiving"],
        preparationTopics: [
          "Degree in Literature or Library & Information Science",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Master's degree in Literature, Languages, or Library Science (varies by advertised post).",
      eligibleBranches: "English, Hindi, Regional Indian Literatures, Comparative Literature, Library Science.",
      experience: "Varies by post (Program Officer, Editorial Assistant, Library Assistant).",
      note: "Refer to Sahitya Akademi's official employment notices for exact age and experience requirements.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Application shortlisting followed by written/skill test (where applicable) and personal interview.",
      rounds: [
        {
          name: "Screening & Written / Skill Assessment",
          detail: "Tests editorial, translation, or domain knowledge depending on the post.",
        },
        {
          name: "Interview",
          detail: "Panel review of literary background and organizational fit.",
        },
      ],
    },
    links: [
      { label: "Sahitya Akademi (Official)", url: "https://sahitya-akademi.gov.in/", type: "Careers" },
      { label: "Employment & Notices", url: "https://sahitya-akademi.gov.in/aboutus/employment.jsp", type: "Recruitment" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },

  // =========================================================================
  // 4. HR (7)
  // =========================================================================
  {
    slug: "deloitte",
    name: "Deloitte",
    category: "hr",
    industry: "Human Capital Consulting, Advisory & Talent",
    headquarters: "London, UK (Major India hubs: Hyderabad, Bengaluru, Mumbai, Gurugram, Pune)",
    website: "https://www2.deloitte.com/in/en.html",
    logo: favicon("deloitte.com"),
    accentColor: "#86BC25",
    shortDescription:
      "Big Four leader in Human Capital Consulting—helping global enterprises design HR tech, workforce strategy, and people analytics.",
    overview:
      "Deloitte's Human Capital practice in India (including Deloitte USI and Deloitte India) works with global organizations on HR transformation, Workday/SAP SuccessFactors implementation, organization design, and talent strategy. It is an ideal launchpad for students interested in the intersection of people, business, and HR technology.",
    highlightsLabel: "HR Practice Focus",
    highlights:
      "HR transformation, cloud HRIS (Workday/SuccessFactors), workforce analytics, and change management.",
    roles: [
      {
        title: "HR Specialist (Human Capital Analyst)",
        summary:
          "Support client HR transformation projects, process mapping, and talent management initiatives.",
        technicalSkills: ["HR Operations", "Change Management", "Stakeholder Communication", "Process Mapping"],
        languagesAndTools: ["Excel", "PowerPoint", "Workday / SAP SuccessFactors (training provided)"],
        concepts: ["Employee Lifecycle", "Talent Strategy", "HR Operating Models"],
        preparationTopics: [
          "Business case structuring and HR consulting scenarios",
          "Clear verbal and written communication",
        ],
      },
      {
        title: "Business Analyst (People Analytics)",
        summary:
          "Analyze attrition, hiring velocity, and workforce planning data for enterprise HR leaders.",
        technicalSkills: ["People Analytics", "Data Visualization", "SQL / Excel Modeling"],
        languagesAndTools: ["Excel", "SQL", "Tableau", "Power BI"],
        concepts: ["Attrition & Retention Metrics", "Workforce Forecasting"],
        preparationTopics: [
          "Interpreting HR datasets and presenting concise executive insights",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "BBA/B.Com/B.Tech/BA or MBA/PGDM (HR/General Management) depending on Analyst vs. Consultant level.",
      eligibleBranches: "Commerce, Management, HR, Engineering, Psychology/Economics.",
      experience: "Campus Analyst: 0–1 year. Consultant: MBA or 2+ years relevant experience.",
      note: "Exact academic and campus eligibility rules are shared per Deloitte India / USI hiring drive.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online aptitude/communication assessment followed by case/group discussion and HR/Partner interviews.",
      rounds: [
        {
          name: "Online Assessment",
          detail: "Aptitude, verbal reasoning, and situational judgment.",
        },
        {
          name: "Group Discussion / Case Study",
          detail: "Collaborative problem-solving on a business or people-strategy prompt.",
        },
        {
          name: "Manager & HR Interview",
          detail: "Behavioral questions, consulting mindset, and role alignment.",
        },
      ],
    },
    links: [
      { label: "Deloitte India Careers", url: "https://www2.deloitte.com/in/en/careers/students.html", type: "Students" },
      { label: "Deloitte Global Careers", url: "https://www2.deloitte.com/global/en/careers.html", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "kpmg",
    name: "KPMG",
    category: "hr",
    industry: "People & Change Advisory, Audit & Consulting",
    headquarters: "Amstelveen, Netherlands (Major India hubs: Gurugram, Mumbai, Bengaluru, Hyderabad)",
    website: "https://kpmg.com/in/en/home.html",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnyWmHwAZiYKBFdywD93ioJLFnfS1dOp9lc81jJv_EDw&s=10",
    accentColor: "#00338D",
    shortDescription:
      "Big Four advisory firm with a strong People & Change practice covering talent management, rewards, and HR governance.",
    overview:
      "KPMG in India advises clients across industries on People & Change—helping leadership teams navigate restructuring, leadership development, total rewards, and internal talent operations.",
    highlightsLabel: "HR Practice Focus",
    highlights:
      "People & Change consulting, total rewards, culture transformation, and internal talent acquisition.",
    roles: [
      {
        title: "HR Specialist (People & Change Analyst)",
        summary:
          "Assist consulting teams with organization design, competency frameworks, and change-readiness assessments.",
        technicalSkills: ["Organization Design", "Competency Mapping", "Research & Benchmarking"],
        languagesAndTools: ["Excel", "PowerPoint", "Survey & Analytics Tools"],
        concepts: ["Change Management (ADKAR)", "Total Rewards", "Performance Management"],
        preparationTopics: [
          "Structured problem solving and real-world HR case awareness",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Graduate (for Analyst/Intern) or MBA/PGDM in HR/Management (for Consultant roles).",
      eligibleBranches: "Management, HR, Commerce, Economics, Psychology, Engineering.",
      experience: "0–2 years for Analyst/Associate tracks.",
      note: "Specific requirements vary by KPMG India team and campus drive.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Aptitude screening followed by behavioral and domain interviews.",
      rounds: [
        {
          name: "Online Test / Resume Shortlist",
          detail: "Logical reasoning, verbal ability, and role-fit screening.",
        },
        {
          name: "Technical / Case Interview",
          detail: "HR fundamentals, analytical thinking, and past internship experiences.",
        },
        {
          name: "Partner / HR Round",
          detail: "Culture fit, professionalism, and long-term career goals.",
        },
      ],
    },
    links: [
      { label: "KPMG India Careers", url: "https://kpmg.com/in/en/home/careers.html", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "ey",
    name: "EY",
    category: "hr",
    industry: "People Advisory Services & Talent Consulting",
    headquarters: "London, UK (Major India hubs: Gurugram, Mumbai, Bengaluru, Kochi, Hyderabad)",
    website: "https://www.ey.com/en_in",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcecEGPcvIcuB0IZHkk7q7YzBH_ZK62vEvile_Au9MJA&s=10",
    accentColor: "#FFE600",
    shortDescription:
      "Big Four firm running People Advisory Services (PAS)—spanning workforce mobility, HR tech, and talent transformation.",
    overview:
      "EY's People Advisory Services (PAS) helps organizations align their people strategy with business goals across global mobility, HR transformation, and workforce analytics. EY India also offers robust internal talent acquisition and campus recruitment internships.",
    highlightsLabel: "HR Practice Focus",
    highlights:
      "People Advisory Services (PAS), global mobility, HR technology, and employee experience.",
    roles: [
      {
        title: "HR Specialist (People Advisory Analyst)",
        summary:
          "Support client engagements in workforce planning, HR policy design, and employee experience.",
        technicalSkills: ["HR Policy & Compliance", "Workforce Planning", "Client Presentation"],
        languagesAndTools: ["Excel", "PowerPoint", "HRIS Platforms"],
        concepts: ["Employee Experience", "Global Mobility", "HR Analytics"],
        preparationTopics: [
          "Analytical reasoning, Excel proficiency, and current HR trends",
        ],
      },
      {
        title: "Business Analyst",
        summary:
          "Build workforce cost models and HR transformation dashboards for enterprise clients.",
        technicalSkills: ["Data Modeling", "SQL / Excel", "Dashboarding"],
        languagesAndTools: ["Excel", "Power BI", "SQL"],
        concepts: ["Cost-Benefit Analysis", "KPI Tracking"],
        preparationTopics: [
          "Structured business cases and data interpretation",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Bachelor's degree (Analyst) or MBA/Master's in HR (Consultant).",
      eligibleBranches: "Management, HR, Commerce, Economics, Engineering.",
      experience: "0+ years for campus/entry-level tracks.",
      note: "Verify specific job requirements on EY Careers.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online assessment followed by HR/Manager interviews and case discussions.",
      rounds: [
        {
          name: "Online Assessment",
          detail: "Numerical, verbal, and logical reasoning.",
        },
        {
          name: "Technical & Case Interview",
          detail: "Scenario-based HR/business questions and resume walkthrough.",
        },
        {
          name: "HR / Leadership Round",
          detail: "Values alignment and communication clarity.",
        },
      ],
    },
    links: [
      { label: "EY India Careers", url: "https://www.ey.com/en_in/careers", type: "Careers" },
      { label: "EY Students & Entry-Level", url: "https://www.ey.com/en_in/careers/students", type: "Students" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "pwc",
    name: "PwC",
    category: "hr",
    industry: "People & Organisation Consulting",
    headquarters: "London, UK (Major India hubs: Gurugram, Mumbai, Bengaluru, Kolkata, Hyderabad)",
    website: "https://www.pwc.in/",
    logo: favicon("pwc.com"),
    accentColor: "#D93954",
    shortDescription:
      "Big Four firm advising organizations on Workforce of the Future, HR transformation, and leadership culture.",
    overview:
      "PwC India's People & Organisation practice partners with enterprises on HR technology, upskilling, organizational culture, and talent operations. Students can apply for consulting analyst roles, summer internships, and internal HR operations.",
    highlightsLabel: "HR Practice Focus",
    highlights:
      "Workforce transformation, leadership & culture, HRIS modernization, and talent analytics.",
    roles: [
      {
        title: "HR Specialist (People & Organisation)",
        summary:
          "Design talent processes, change-management toolkits, and HR operating models.",
        technicalSkills: ["Change Management", "Talent Management", "Qualitative & Quantitative Research"],
        languagesAndTools: ["Excel", "PowerPoint", "HRIS Tools"],
        concepts: ["Culture Diagnostics", "Upskilling Strategy"],
        preparationTopics: [
          "Structuring ambiguity and communicating people-first solutions",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Graduate or MBA/PGDM (HR/Management) depending on role level.",
      eligibleBranches: "Management, HR, Commerce, Humanities, Engineering.",
      experience: "Internships & Associates: 0–1 year.",
      note: "Check PwC India Careers for active campus and lateral criteria.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Aptitude assessment followed by case/technical interviews and partner round.",
      rounds: [
        {
          name: "Online Aptitude & Psychometric Test",
          detail: "Reasoning, numerical ability, and workplace behavior.",
        },
        {
          name: "Technical & HR Interviews",
          detail: "Domain knowledge, teamwork, and client-readiness.",
        },
      ],
    },
    links: [
      { label: "PwC India Careers", url: "https://www.pwc.in/careers.html", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "mercer",
    name: "Mercer",
    category: "hr",
    industry: "HR Consulting, Compensation & Benefits",
    headquarters: "New York, USA (Major India hubs: Gurugram, Mumbai, Bengaluru, Noida)",
    website: "https://www.mercer.com/",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNr0rNvKpF5os1BXHSzVKWLaOFaKqlgDcBMynZFdM5kg&s=10",
    accentColor: "#0073CF",
    shortDescription:
      "Global leader in talent, compensation benchmarking, total rewards, and employee health & benefits consulting.",
    overview:
      "Mercer (a Marsh McLennan business) is one of the world's most specialized HR and talent consulting firms. In India—including Mercer India and Mercer Mettl—teams work on executive compensation, salary surveys, job evaluation, talent assessments, and retirement/benefits advisory.",
    highlightsLabel: "HR Practice Focus",
    highlights:
      "Total rewards, compensation benchmarking, talent assessment science, and benefits consulting.",
    roles: [
      {
        title: "HR Specialist (Rewards & Talent Analyst)",
        summary:
          "Analyze compensation benchmarks, job leveling frameworks, and talent assessment data.",
        technicalSkills: ["Compensation & Benefits", "Job Evaluation", "Survey Data Analysis"],
        languagesAndTools: ["Excel (Advanced)", "PowerPoint", "Statistical Tools"],
        concepts: ["Pay Equity", "Total Rewards Architecture", "Psychometric Assessments"],
        preparationTopics: [
          "Strong Excel skills (VLOOKUP/XLOOKUP, pivot tables) and compensation basics",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Bachelor's in Commerce/Economics/Management/Stats or MBA (HR).",
      eligibleBranches: "HR, Commerce, Economics, Statistics, Management.",
      experience: "0–2 years for Analyst roles.",
      note: "Specific eligibility varies across Mercer Consulting and Mercer Mettl postings.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Analytical/Excel assessment followed by domain and HR interviews.",
      rounds: [
        {
          name: "Aptitude & Excel / Analytical Test",
          detail: "Tests numerical accuracy and data interpretation.",
        },
        {
          name: "Domain & HR Interviews",
          detail: "Interest in rewards/talent consulting and structured thinking.",
        },
      ],
    },
    links: [
      { label: "Mercer Careers", url: "https://careers.marshmclennan.com/", type: "Careers" },
      { label: "Mercer India", url: "https://www.mercer.com/en-in/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "randstad",
    name: "Randstad",
    category: "hr",
    industry: "Talent Acquisition, Staffing & Workforce Solutions",
    headquarters: "Diemen, Netherlands (India HQ: Chennai, with offices across major cities)",
    website: "https://www.randstad.in/",
    logo: favicon("randstad.com"),
    accentColor: "#2175D9",
    shortDescription:
      "One of the world's largest talent and recruitment firms—specializing in tech hiring, executive search, and RPO.",
    overview:
      "Randstad India connects thousands of candidates with leading technology, manufacturing, and enterprise employers every year. Working at Randstad gives early-career HR professionals hands-on mastery in end-to-end recruitment, Boolean sourcing, ATS workflows, and client account management.",
    highlightsLabel: "HR Practice Focus",
    highlights:
      "End-to-end talent acquisition, tech & IT recruitment, Recruitment Process Outsourcing (RPO), and staffing.",
    roles: [
      {
        title: "HR Specialist (Talent Acquisition / Recruiter)",
        summary:
          "Source, screen, and coordinate interviews for technical and non-technical roles across client accounts.",
        technicalSkills: ["Talent Sourcing", "Candidate Screening", "ATS Management", "Stakeholder Coordination"],
        languagesAndTools: ["LinkedIn Recruiter", "Naukri/ATS", "Boolean Search", "Excel"],
        concepts: ["Hiring Funnel Metrics", "Offer Negotiation", "Employer Branding"],
        preparationTopics: [
          "Understanding tech/non-tech job descriptions and structured candidate screening",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Any Graduate or MBA/PGDM (HR preferred for specialized tracks).",
      eligibleBranches: "Management, HR, Commerce, Humanities, or Engineering grads interested in tech recruiting.",
      experience: "Freshers (0–1 year) for Associate Recruiter / Trainee roles.",
      note: "Check Randstad India Careers for location-specific openings.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Resume screening, communication check, and hiring manager interview.",
      rounds: [
        {
          name: "HR Screening Call",
          detail: "Communication clarity, motivation for recruitment, and role awareness.",
        },
        {
          name: "Hiring Manager Interview",
          detail: "Situational role-play (pitching a role/handling objections) and cultural fit.",
        },
      ],
    },
    links: [
      { label: "Randstad India Careers", url: "https://www.randstad.in/about-us/careers/", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "adecco",
    name: "Adecco",
    category: "hr",
    industry: "Workforce Solutions, Staffing & HR Services",
    headquarters: "Zurich, Switzerland (India HQ: Bengaluru)",
    website: "https://www.adecco.co.in/",
    logo: favicon("adecco.com"),
    accentColor: "#EF3340",
    shortDescription:
      "Global workforce solutions provider offering careers in recruitment, HR operations, compliance, and client delivery.",
    overview:
      "The Adecco Group operates across 60+ countries, helping companies scale their teams through permanent recruitment, general staffing, and career transition services. In India, Adecco offers entry-level opportunities in talent acquisition, HR operations, payroll compliance, and account management.",
    highlightsLabel: "HR Practice Focus",
    highlights:
      "High-volume & specialized recruitment, HR compliance, onboarding operations, and client delivery.",
    roles: [
      {
        title: "HR Specialist (Recruitment & HR Operations)",
        summary:
          "Manage candidate pipelines, onboarding documentation, and client coordination.",
        technicalSkills: ["End-to-End Recruitment", "HR Operations", "Onboarding & Compliance"],
        languagesAndTools: ["ATS Platforms", "Excel", "HRMS"],
        concepts: ["Labour Law Basics", "TAT & Offer-to-Join Ratio"],
        preparationTopics: [
          "Strong interpersonal communication, organization, and attention to detail",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Bachelor's degree in any discipline or MBA/PGDM in HR.",
      eligibleBranches: "Open to graduates across Management, Commerce, Arts, and Science.",
      experience: "0–2 years for Trainee / Executive roles.",
      note: "Specific requirements depend on the city and vertical.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Screening call followed by operations/recruitment manager interview.",
      rounds: [
        {
          name: "Initial HR Screen",
          detail: "Communication and motivation for HR & staffing.",
        },
        {
          name: "Managerial Interview",
          detail: "Scenario questions on candidate handling, deadlines, and client service.",
        },
      ],
    },
    links: [
      { label: "Adecco India Careers", url: "https://www.adecco.co.in/careers", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },

  // =========================================================================
  // 5. STARTUP (9)
  // =========================================================================
  {
    slug: "razorpay",
    name: "Razorpay",
    category: "startup",
    industry: "Fintech & Payments Infrastructure",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://razorpay.com/",
    logo: favicon("razorpay.com"),
    accentColor: "#3395FF",
    shortDescription:
      "India's leading full-stack payments and business banking platform—known for high-ownership engineering and fintech scale.",
    overview:
      "Razorpay powers online payments, payroll, and business banking for millions of Indian businesses. For students and young engineers, Razorpay offers high-ownership internships and SDE-1 roles where you work on low-latency APIs, idempotency, fraud detection, and sleek checkout UIs.",
    highlightsLabel: "Startup Culture",
    highlights:
      "High engineering autonomy, strong API-first design culture, and rapid learning in mission-critical fintech.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build resilient payment gateways, ledger services, and high-throughput distributed APIs.",
        technicalSkills: ["Backend Systems", "Database Transactions", "DSA", "API Security"],
        languagesAndTools: ["Go", "Java", "PHP", "Python", "MySQL", "Redis", "Kafka"],
        concepts: ["Idempotency", "ACID Transactions", "Microservices", "Rate Limiting"],
        preparationTopics: [
          "DSA fundamentals + clean low-level design",
          "How payment gateways handle retries, webhooks, and consistency",
        ],
      },
      {
        title: "Frontend Developer",
        summary:
          "Build fast, accessible checkout experiences and merchant dashboards used by millions.",
        technicalSkills: ["React", "Performance Optimization", "State Management", "Accessibility"],
        languagesAndTools: ["TypeScript", "JavaScript", "React", "Blade Design System"],
        concepts: ["Bundle Optimization", "Browser Security", "Responsive Design"],
        preparationTopics: [
          "JavaScript internals, React rendering optimization, and machine-coding rounds",
        ],
      },
      {
        title: "Product Manager",
        summary:
          "Own merchant onboarding, checkout conversion, or banking workflows from discovery to launch.",
        technicalSkills: ["Product Analytics", "Fintech UX", "Experimentation"],
        languagesAndTools: ["SQL", "Mixpanel/Amplitude", "Figma"],
        concepts: ["Conversion Funnels", "UPI & Payment Rails"],
        preparationTopics: [
          "Fintech product teardowns and metric-driven prioritization",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech/M.Tech or equivalent practical engineering skills.",
      eligibleBranches: "Open to all branches if you have strong coding, projects, or internship experience.",
      experience: "Internships: final/pre-final year students. SDE-1: 0–2 years.",
      note: "Razorpay values demonstrable projects, hackathons, and problem-solving over rigid GPA cutoffs.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online coding/assignment followed by DSA, LLD/Machine Coding, and Hiring Manager rounds.",
      rounds: [
        {
          name: "Online Coding / Machine Coding",
          detail: "DSA problems or a practical mini-app / API build.",
        },
        {
          name: "Technical Interviews (2 rounds)",
          detail: "DSA, system/low-level design, databases, and project deep-dives.",
        },
        {
          name: "Hiring Manager / Culture Fit",
          detail: "Ownership mindset, collaboration, and fintech curiosity.",
        },
      ],
    },
    links: [
      { label: "Razorpay Careers", url: "https://razorpay.com/jobs/", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "zepto",
    name: "Zepto",
    category: "startup",
    industry: "Quick Commerce & Hyperlocal Logistics",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://www.zeptonow.com/",
    logo: favicon("zeptonow.com"),
    accentColor: "#5C16C5",
    shortDescription:
      "India's 10-minute quick-commerce unicorn—building real-time inventory, dark-store ops, and hyperlocal routing tech.",
    overview:
      "Zepto revolutionized grocery and essentials delivery across Indian metros with its 10-minute delivery model. Behind every order is real-time inventory tracking, demand forecasting, dark-store picking optimization, and mobile engineering. It's a fast-paced environment where impact is visible immediately.",
    highlightsLabel: "Startup Culture",
    highlights:
      "High velocity, bias for action, and solving real-world physical + digital logistics problems.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build real-time inventory, pricing, order-routing, and consumer mobile/backend systems.",
        technicalSkills: ["Backend / Mobile Engineering", "DSA", "Caching & Queues", "Database Design"],
        languagesAndTools: ["Java", "Go", "Python", "React Native", "PostgreSQL", "Redis"],
        concepts: ["Event-Driven Architecture", "Concurrency", "Geospatial Indexing"],
        preparationTopics: [
          "DSA + practical system design for high-concurrency inventory updates",
        ],
      },
      {
        title: "Data Analyst",
        summary:
          "Optimize dark-store inventory, delivery ETAs, and customer retention through data.",
        technicalSkills: ["SQL", "Python", "Operations Analytics", "A/B Testing"],
        languagesAndTools: ["SQL", "Python", "Tableau / Looker"],
        concepts: ["Supply-Demand Forecasting", "Unit Economics"],
        preparationTopics: [
          "SQL problem solving and quick-commerce operational metrics",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.Tech/B.E. or strong hands-on engineering/analytics portfolio.",
      eligibleBranches: "Open to candidates with strong coding/analytical skills.",
      experience: "Internships & Entry-level: 0–2 years.",
      note: "Check Zepto Careers for current campus and lateral openings.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Coding/analytical screening followed by problem-solving, LLD, and leadership rounds.",
      rounds: [
        {
          name: "Online Test / Resume Shortlist",
          detail: "DSA coding or analytical case problems.",
        },
        {
          name: "Technical Rounds (2 rounds)",
          detail: "Problem solving, system/schema design, and past project depth.",
        },
        {
          name: "Hiring Manager Round",
          detail: "Ownership, speed of execution, and product thinking.",
        },
      ],
    },
    links: [
      { label: "Zepto Careers", url: "https://www.zeptonow.com/careers", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "cred",
    name: "CRED",
    category: "startup",
    industry: "Fintech, Credit & Member Lifestyle",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://cred.club/",
    logo: favicon("cred.club"),
    accentColor: "#1E1E1E",
    shortDescription:
      "Design-obsessed fintech platform for creditworthy Indians—famous for its craft in UI/UX, mobile, and backend engineering.",
    overview:
      "CRED rewards creditworthy individuals for paying bills on time and offers curated financial products, UPI, and commerce experiences. CRED is widely admired in India's tech ecosystem for its obsessive attention to design craft, smooth animations, and strong engineering standards.",
    highlightsLabel: "Startup Culture",
    highlights:
      "High bar for visual & engineering craft, small high-impact teams, and strong product taste.",
    roles: [
      {
        title: "Frontend Developer / Mobile Engineer",
        summary:
          "Craft fluid, high-FPS interfaces and design-system components for web, iOS, and Android.",
        technicalSkills: ["UI Craft & Animations", "Performance", "Component Architecture"],
        languagesAndTools: ["React", "TypeScript", "Swift", "Kotlin"],
        concepts: ["Rendering Performance", "State Management", "Design Systems"],
        preparationTopics: [
          "Machine coding a polished UI with clean state and edge-case handling",
        ],
      },
      {
        title: "Software Engineer (Backend)",
        summary:
          "Build secure, low-latency financial services, rewards engines, and data pipelines.",
        technicalSkills: ["Distributed Systems", "Clean Code", "Databases", "Security"],
        languagesAndTools: ["Java", "Go", "Python", "AWS", "Kafka"],
        concepts: ["Idempotency", "API Design", "Scalability"],
        preparationTopics: [
          "Clean LLD/machine coding and practical backend architecture",
        ],
      },
      {
        title: "UI/UX Designer",
        summary:
          "Shape iconic, tactile product experiences and motion systems.",
        technicalSkills: ["Visual Design", "Motion & Micro-interactions", "User Flows"],
        languagesAndTools: ["Figma", "After Effects / Lottie"],
        concepts: ["Design Systems", "Typography & Hierarchy"],
        preparationTopics: [
          "Portfolio showcasing craft, motion sensibility, and product thinking",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.Tech/B.E. or equivalent portfolio of shipped products/projects.",
      eligibleBranches: "Skill-first hiring; open to strong builders across backgrounds.",
      experience: "Internships & New Grad: 0–1 year.",
      note: "A strong GitHub, live projects, or design portfolio carries major weight at CRED.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Practical take-home or machine-coding assignment followed by engineering/design deep-dives.",
      rounds: [
        {
          name: "Assignment / Machine Coding",
          detail: "Build a clean, working feature or service with good architecture.",
        },
        {
          name: "Technical / Craft Interviews",
          detail: "Code walkthrough, extensions, DSA/system design, and product sense.",
        },
        {
          name: "Culture & Leadership Round",
          detail: "Alignment with CRED's standards of craft and ownership.",
        },
      ],
    },
    links: [
      { label: "CRED Careers", url: "https://careers.cred.club/", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "groww",
    name: "Groww",
    category: "startup",
    industry: "Wealthtech & Retail Investing",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://groww.in/",
    logo: favicon("groww.in"),
    accentColor: "#00D09C",
    shortDescription:
      "India's leading retail investing platform making stocks, mutual funds, and F&O simple and accessible.",
    overview:
      "Groww has onboarded tens of millions of first-time investors across India by turning complex financial workflows into clean, approachable software. Engineering at Groww tackles real-time market data streaming, high-concurrency order execution, and reliable mobile/web experiences.",
    highlightsLabel: "Startup Culture",
    highlights:
      "Customer-first simplicity, transparent engineering culture, and high-reliability financial systems.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build real-time stock market feeds, order-matching integrations, and scalable backend services.",
        technicalSkills: ["Java/Backend Systems", "DSA", "Concurrency", "Databases"],
        languagesAndTools: ["Java", "Spring Boot", "Go", "MySQL", "Kafka", "Redis"],
        concepts: ["Low Latency", "Distributed Caching", "Fault Tolerance"],
        preparationTopics: [
          "DSA, core Java/Spring Boot, and database indexing/transactions",
        ],
      },
      {
        title: "Frontend Developer",
        summary:
          "Build fast, responsive investing dashboards, charts, and web trading workflows.",
        technicalSkills: ["React / Next.js", "Web Performance", "Data Visualization"],
        languagesAndTools: ["JavaScript", "TypeScript", "React", "HTML/CSS"],
        concepts: ["WebSockets", "Client Caching", "Rendering Optimization"],
        preparationTopics: [
          "React internals, JavaScript fundamentals, and UI machine coding",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech in CS/IT/allied fields or equivalent strong engineering background.",
      eligibleBranches: "CS, IT, ECE, or demonstrated software development skills.",
      experience: "Internships & SDE-1: 0–1 year.",
      note: "Check Groww Careers for active internship and graduate openings.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online coding/assignment followed by DSA, LLD/frontend rounds, and hiring manager discussion.",
      rounds: [
        {
          name: "Online Assessment",
          detail: "DSA coding questions and CS fundamentals.",
        },
        {
          name: "Technical Interviews (2 rounds)",
          detail: "Problem solving, system/LLD or frontend architecture, and project deep-dive.",
        },
        {
          name: "Hiring Manager / HR Round",
          detail: "Ownership, curiosity about wealthtech, and team fit.",
        },
      ],
    },
    links: [
      { label: "Groww Careers", url: "https://groww.in/careers", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "meesho",
    name: "Meesho",
    category: "startup",
    industry: "Social E-Commerce & Value Marketplace",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://www.meesho.com/",
    logo: favicon("meesho.com"),
    accentColor: "#F43397",
    shortDescription:
      "India's value e-commerce giant empowering millions of small sellers—solving search, personalization, and logistics at Bharat scale.",
    overview:
      "Meesho connects hundreds of thousands of small businesses with value-conscious shoppers across Tier 2, 3, and 4 cities in India. Engineers and data scientists at Meesho work on search ranking, multilingual personalization, logistics optimization, and building lightweight apps that run smoothly on budget smartphones.",
    highlightsLabel: "Startup Culture",
    highlights:
      "Solving for 'Bharat' scale, strong data-driven experimentation, and inclusive engineering culture.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Scale catalog, checkout, search, and logistics microservices serving millions of daily orders.",
        technicalSkills: ["Backend Engineering", "DSA", "System Design", "Caching"],
        languagesAndTools: ["Java", "Go", "Python", "Kafka", "MySQL", "Elasticsearch"],
        concepts: ["Microservices", "High-Throughput APIs", "Eventual Consistency"],
        preparationTopics: [
          "DSA + Low-Level Design (machine coding) + backend scalability",
        ],
      },
      {
        title: "AI/ML Engineer",
        summary:
          "Build product recommendation, visual search, and fraud detection models.",
        technicalSkills: ["Machine Learning", "NLP / Computer Vision", "Feature Engineering"],
        languagesAndTools: ["Python", "PyTorch", "Spark", "SQL"],
        concepts: ["Ranking & Retrieval", "A/B Experimentation"],
        preparationTopics: [
          "Recommender systems, ML fundamentals, and Python coding",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech, M.Tech, or equivalent practical experience.",
      eligibleBranches: "CS, IT, ECE, or strong engineering/ML portfolio.",
      experience: "Internships & SDE-1: 0–1 year.",
      note: "Check Meesho Careers for current university and early-career openings.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online test / HackerRank followed by Machine Coding, DSA/Design, and Hiring Manager rounds.",
      rounds: [
        {
          name: "Online Coding Round",
          detail: "DSA problems testing algorithmic efficiency.",
        },
        {
          name: "Machine Coding / LLD",
          detail: "Clean, extensible object-oriented code for a real-world problem.",
        },
        {
          name: "DSA & Hiring Manager Rounds",
          detail: "Problem solving, project architecture, and Meesho mantras alignment.",
        },
      ],
    },
    links: [
      { label: "Meesho Careers", url: "https://www.meesho.io/jobs", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "swiggy",
    name: "Swiggy",
    category: "startup",
    industry: "Food Delivery, Quick Commerce (Instamart) & Logistics",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://www.swiggy.com/",
    logo: favicon("swiggy.com"),
    accentColor: "#FC8019",
    shortDescription:
      "Pioneer of on-demand convenience in India—powering Swiggy Food, Instamart, and Dineout with real-time logistics tech.",
    overview:
      "Swiggy operates one of India's most complex real-time logistics networks, matching customers, restaurants/dark stores, and delivery partners every second. Engineering at Swiggy spans Go/Java microservices, geospatial routing, ETA prediction ML models, and high-traffic consumer apps.",
    highlightsLabel: "Startup Culture",
    highlights:
      "Remote-first flexibility for many tech teams, deep algorithmic logistics challenges, and customer obsession.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build real-time order tracking, dispatch algorithms, and scalable food/Instamart services.",
        technicalSkills: ["Backend Systems", "DSA", "LLD", "Databases"],
        languagesAndTools: ["Java", "Go", "Python", "AWS", "Kafka", "DynamoDB"],
        concepts: ["Distributed Systems", "Geospatial Systems", "Concurrency"],
        preparationTopics: [
          "Machine coding (clean OOP), DSA, and practical system design",
        ],
      },
      {
        title: "Data Analyst",
        summary:
          "Analyze delivery partner efficiency, surge pricing, and customer retention.",
        technicalSkills: ["SQL", "Python", "Experimentation", "Business Metrics"],
        languagesAndTools: ["SQL", "Python", "Tableau"],
        concepts: ["Funnel Analysis", "Marketplace Supply-Demand"],
        preparationTopics: [
          "SQL queries and marketplace analytics case studies",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech or equivalent engineering/analytics background.",
      eligibleBranches: "Open to strong problem solvers across technical branches.",
      experience: "Internships & Entry-level: 0–1 year.",
      note: "Specific eligibility is listed on each Swiggy Careers posting.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Coding/assignment followed by Machine Coding, Problem Solving/Design, and Hiring Manager rounds.",
      rounds: [
        {
          name: "Online Assessment / Assignment",
          detail: "DSA coding or practical problem solving.",
        },
        {
          name: "Machine Coding & Technical Rounds",
          detail: "Clean modular code, DSA, and system design fundamentals.",
        },
        {
          name: "Hiring Manager Round",
          detail: "Behavioral fit, ownership, and past project impact.",
        },
      ],
    },
    links: [
      { label: "Swiggy Careers", url: "https://careers.swiggy.com/", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "zomato",
    name: "Zomato",
    category: "startup",
    industry: "Food Delivery, Quick Commerce (Blinkit) & Dining",
    headquarters: "Gurugram, Haryana, India",
    website: "https://www.zomato.com/",
    logo: favicon("zomato.com"),
    accentColor: "#E23744",
    shortDescription:
      "India's food-tech and quick-commerce powerhouse (Zomato & Blinkit) known for fast execution and product-first engineering.",
    overview:
      "Headquartered in Gurugram, Zomato (part of Eternal Ltd., along with Blinkit, Hyperpure, and District) builds consumer, merchant, and delivery-partner platforms used across hundreds of Indian cities. Zomato values builders who move fast, care deeply about user experience, and take end-to-end ownership.",
    highlightsLabel: "Startup Culture",
    highlights:
      "Fast-moving, product-obsessed teams with high ownership from day one.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build high-availability consumer APIs, search/discovery, and logistics platforms.",
        technicalSkills: ["Backend / Mobile Development", "DSA", "Database Optimization"],
        languagesAndTools: ["Go", "Python", "Java", "Kotlin", "Swift", "PostgreSQL"],
        concepts: ["Caching", "High Availability", "API Performance"],
        preparationTopics: [
          "DSA fundamentals, SQL/database design, and real-world debugging",
        ],
      },
      {
        title: "Product Manager",
        summary:
          "Improve discovery, ordering conversion, and restaurant/delivery partner workflows.",
        technicalSkills: ["Product Sense", "Data Analysis", "UX Intuition"],
        languagesAndTools: ["SQL", "Analytics Tools", "Figma"],
        concepts: ["Marketplace Dynamics", "Growth Loops"],
        preparationTopics: [
          "App teardowns and structured product improvement cases",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.Tech/B.E. or strong portfolio of shipped apps/projects.",
      eligibleBranches: "Open to strong builders across engineering and product.",
      experience: "Internships & Entry-level: 0–1 year.",
      note: "Check Zomato's official careers page for open roles.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Resume/coding screen followed by technical problem-solving and leadership/culture rounds.",
      rounds: [
        {
          name: "Coding / Portfolio Screen",
          detail: "DSA coding or review of shipped projects.",
        },
        {
          name: "Technical Interviews (2 rounds)",
          detail: "Problem solving, system design basics, and practical engineering.",
        },
        {
          name: "Culture & Ownership Round",
          detail: "Bias for action and product mindset.",
        },
      ],
    },
    links: [
      { label: "Zomato Careers", url: "https://www.zomato.com/careers", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "phonepe",
    name: "PhonePe",
    category: "startup",
    industry: "Digital Payments, UPI & Financial Services",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://www.phonepe.com/",
    logo: favicon("phonepe.com"),
    accentColor: "#5F259F",
    shortDescription:
      "India's largest UPI payments platform—engineering for billions of monthly transactions with rock-solid reliability.",
    overview:
      "PhonePe processes billions of UPI transactions every month alongside insurance, wealth, and merchant services. Engineering at PhonePe focuses heavily on reliability, low-latency Java/distributed systems, and clean low-level design.",
    highlightsLabel: "Startup Culture",
    highlights:
      "Extreme scale reliability, strong engineering fundamentals, and deep fintech domain expertise.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build high-throughput payment switches, merchant APIs, and distributed storage systems.",
        technicalSkills: ["DSA", "Low-Level Design", "Distributed Systems", "Concurrency"],
        languagesAndTools: ["Java", "C++", "Go", "MySQL", "Aerospike", "Kafka"],
        concepts: ["Thread Safety", "Database Sharding", "Fault Tolerance"],
        preparationTopics: [
          "Machine coding (clean, extensible Java/C++) and medium-hard DSA",
        ],
      },
      {
        title: "Data Analyst",
        summary:
          "Track transaction success rates, merchant growth, and fraud patterns.",
        technicalSkills: ["SQL", "Python", "Data Visualization"],
        languagesAndTools: ["SQL", "Python", "Tableau"],
        concepts: ["Funnel & Anomaly Detection"],
        preparationTopics: [
          "Advanced SQL and structured analytical problem solving",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "B.E./B.Tech/M.Tech in CS/IT or equivalent engineering skill.",
      eligibleBranches: "CS, IT, ECE, EE, or strong coding background.",
      experience: "Internships & SDE-1: 0–1 year.",
      note: "Refer to PhonePe Careers for current campus and off-campus criteria.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Online coding followed by Machine Coding, Problem Solving/DSA, and Hiring Manager rounds.",
      rounds: [
        {
          name: "Online Coding Test",
          detail: "2–3 DSA problems.",
        },
        {
          name: "Machine Coding Round",
          detail: "90-minute hands-on coding of a modular system.",
        },
        {
          name: "PS/DS & Hiring Manager Rounds",
          detail: "Algorithms, system design fundamentals, and culture fit.",
        },
      ],
    },
    links: [
      { label: "PhonePe Careers", url: "https://www.phonepe.com/careers/", type: "Careers" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
  {
    slug: "zerodha",
    name: "Zerodha",
    category: "startup",
    industry: "Stock Broking & Retail Fintech",
    headquarters: "Bengaluru, Karnataka, India",
    website: "https://zerodha.com/",
    logo: favicon("zerodha.com"),
    accentColor: "#387ED1",
    shortDescription:
      "Bootstrapped fintech icon behind Kite and Coin—famous for its lean, open-source-loving, no-nonsense engineering culture.",
    overview:
      "Zerodha is India's largest retail stockbroker, built without external VC funding and run by a remarkably lean, high-trust tech team. Known for its FOSS (Free & Open Source Software) contributions and calm work culture, Zerodha hires engineers who genuinely love building reliable software rather than chasing hype.",
    highlightsLabel: "Startup Culture",
    highlights:
      "Bootstrapped, calm & sustainable engineering culture, strong open-source ethos, and minimalist tech stacks.",
    roles: [
      {
        title: "Software Engineer",
        summary:
          "Build and maintain trading platforms (Kite), back-office systems, and high-reliability Go/Python services.",
        technicalSkills: ["Systems & Backend Programming", "SQL & PostgreSQL", "Open Source Mindset"],
        languagesAndTools: ["Go", "Python", "Vue.js", "PostgreSQL", "Redis", "Linux"],
        concepts: ["Network Programming", "Database Performance", "Simplicity in Architecture"],
        preparationTopics: [
          "Real-world coding, open-source contributions, and deep understanding of HTTP/SQL/Linux",
        ],
      },
    ],
    eligibility: {
      isVerified: true,
      qualifications: "Skill and proof-of-work matter far more than degrees or CGPA at Zerodha.",
      eligibleBranches: "Open to anyone with strong programming fundamentals and real projects.",
      experience: "Varies by opening; check Zerodha's careers page.",
      note: "Zerodha hires selectively and rarely runs mass campus drives—strong GitHub projects help.",
    },
    hiringProcess: {
      isVerified: true,
      summary: "Portfolio/GitHub review and practical conversations with the engineering team.",
      rounds: [
        {
          name: "Application & Code/Project Review",
          detail: "Review of real projects, open-source work, or practical problem-solving.",
        },
        {
          name: "Technical Conversations",
          detail: "Deep-dive into how you build, debug, and reason about systems.",
        },
      ],
    },
    links: [
      { label: "Zerodha Careers", url: "https://zerodha.com/careers/", type: "Careers" },
      { label: "Zerodha Tech Blog", url: "https://zerodha.tech/", type: "Program" },
    ],
    lastVerified: LAST_VERIFIED_DATE,
  },
];

export function getOrganizationsByCategory(categoryId) {
  return ORGANIZATIONS.filter((org) => org.category === categoryId);
}

export function getOrganizationBySlug(categoryId, slug) {
  return ORGANIZATIONS.find(
    (org) => org.category === categoryId && org.slug === slug
  );
}
